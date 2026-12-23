// Gift card balance check. The page sends the card number and PIN here, and this
// asks Prime (the till system). The Prime key stays on the server: this code is
// public, so the key is only ever set as PRIME_GIFT_CARD_KEY in the hosting
// settings. Prime counts wrong tries and pauses a card that is being guessed.
// Never log the request here: it holds the customer's PIN.

const PRIME_API = "https://api.banzab.com";

// "ss0302 8370" and "SS-0302-8370" are the same card.
const cardNumber = (value: unknown) => {
  const plain = String(value ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const digits = plain.replace(/^SS/, "");
  return /^\d{8}$/.test(digits) ? `SS-${digits.slice(0, 4)}-${digits.slice(4)}` : "";
};

// 2028-12-31 is shown as 31/12/2028, as printed on the card.
const printedDate = (value: unknown) => String(value ?? "").split("-").reverse().join("/");

export default defineEventHandler(async (event) => {
  setResponseHeader(event, "Cache-Control", "no-store");

  const key = String(process.env.PRIME_GIFT_CARD_KEY || "").trim();
  if (!key) throw createError({ statusCode: 503, statusMessage: "Not available" });
  if (getRequestHeader(event, "sec-fetch-site") === "cross-site") {
    throw createError({ statusCode: 403, statusMessage: "Not allowed" });
  }

  const body = (await readBody(event).catch(() => null)) || {};
  const card = cardNumber(body.card);
  const pin = String(body.pin ?? "").trim();
  if (!card || !/^\d{4}$/.test(pin)) {
    throw createError({ statusCode: 404, statusMessage: "Not found" });
  }

  // Vercel sets x-real-ip itself, so a visitor cannot choose it.
  const visitor = getRequestHeader(event, "x-real-ip") || getRequestIP(event) || "";

  let response: Response;
  try {
    response = await fetch(`${process.env.PRIME_API_URL || PRIME_API}/v1/gift_cards/balance`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Prime-Client-IP": visitor,
      },
      body: JSON.stringify({ card_number: card, pin }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw createError({ statusCode: 503, statusMessage: "Not available" });
  }

  if (response.status === 404) throw createError({ statusCode: 404, statusMessage: "Not found" });
  if (response.status === 429) throw createError({ statusCode: 429, statusMessage: "Too many tries" });
  if (!response.ok) {
    console.error("Gift card balance: Prime answered", response.status);
    throw createError({ statusCode: 503, statusMessage: "Not available" });
  }

  const answer = await response.json().catch(() => null);
  if (!answer || typeof answer.balance_iqd !== "number") {
    throw createError({ statusCode: 503, statusMessage: "Not available" });
  }
  return {
    status: String(answer.status || ""),
    balance: answer.balance_iqd,
    validUntil: answer.valid_until ? printedDate(answer.valid_until) : "",
    history: (Array.isArray(answer.uses) ? answer.uses : []).slice(0, 10).map((use: any) => ({
      date: printedDate(use.date),
      branch: String(use.branch || ""),
      total: Number(use.amount_iqd) || 0,
    })),
  };
});
