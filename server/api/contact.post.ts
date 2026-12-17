import nodemailer from "nodemailer";

// Enquiries are delivered to the shared contact address. That address is a
// Google Group, and a group has no sign-in of its own, so the site signs in to
// Gmail as a real mailbox (GMAIL_USER) and sends to the group from there.
const CONTACT_ADDRESS = "contact@banzab.com";

const clean = (value: unknown) => String(value ?? "").trim();

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) || {};
  const type = clean(body.type);
  const firstName = clean(body.firstName);
  const lastName = clean(body.lastName);
  const email = clean(body.email);
  const phone = clean(body.phone);
  const company = clean(body.company);
  const subject = clean(body.subject).replace(/[\r\n]+/g, " ");
  const message = clean(body.message);

  if (!firstName || !email || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: "First name, email, and message are required.",
    });
  }

  const config = useRuntimeConfig();

  // The mailbox the site signs in as. Read when the request runs.
  const gmailUser = clean(process.env.GMAIL_USER || config.gmailUser) || CONTACT_ADDRESS;

  // Drop any spaces from the app password: Google shows it in four groups, so a
  // saved value may contain spaces that are not part of it.
  const gmailAppPassword = clean(
    process.env.GMAIL_APP_PASSWORD || config.gmailAppPassword,
  ).replace(/\s+/g, "");

  const fullName = [firstName, lastName].filter(Boolean).join(" ");

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  try {
    await transporter.sendMail({
      from: { name: `${fullName} via banzab.com`, address: gmailUser },
      replyTo: { name: fullName, address: email },
      to: CONTACT_ADDRESS,
      subject: subject || `Contact form message from ${fullName}`,
      text: `Name: ${fullName}\nEmail: ${email}\nType: ${type || "N/A"}\nPhone: ${phone || "N/A"}\nCompany: ${company || "N/A"}\n\n${message}`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${type ? `<p><strong>Inquiry Type:</strong> ${escapeHtml(type)}</p>` : ""}
        ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
        ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ""}
        <hr />
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });

    return { success: true, message: "Email sent successfully." };
  } catch (error) {
    console.error("Email send error:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to send email.",
    });
  }
});
