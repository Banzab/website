// Records what visitors do, beyond which pages they open: starting a WhatsApp
// chat, writing an email, calling, opening a café in Google Maps, following a
// link to Instagram or YouTube, leaving for another site, and choosing a
// language. Sent enquiries are recorded by the two forms themselves.
//
// Nothing here identifies a visitor: each record is the name of the action,
// the page it happened on and one detail such as the café's name.
import { localeFromPath } from "~/utils/locales";

const OWN_HOSTS = ["www.banzab.com", "banzab.com", "banzab.vercel.app"];

export default defineNuxtPlugin(() => {
  // name: what happened. details: short text or numbers only.
  const measure = (name, details = {}) => {
    try {
      window.va?.("event", { name, data: { page: window.location.pathname, ...details } });
    } catch {
      // Statistics must never get in a visitor's way.
    }
  };

  // The link's words, without the "(opens in Google Maps)" note for screen readers.
  const label = (link) =>
    (link.textContent || "").replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim().slice(0, 60);

  document.addEventListener(
    "click",
    (event) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link) return;
      const href = link.getAttribute("href") || "";

      if (href.startsWith("mailto:")) return measure("Email started");
      if (href.startsWith("tel:")) return measure("Phone call started");

      let url;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      const host = url.hostname.replace(/^www\./, "");

      if (host === "wa.me" || host.endsWith("whatsapp.com")) return measure("WhatsApp started");
      if (host === "share.google" || host === "maps.app.goo.gl" || (host.endsWith("google.com") && url.pathname.startsWith("/maps"))) {
        return measure("Map opened", { place: link.dataset.measurePlace || label(link) });
      }
      if (host.endsWith("instagram.com")) return measure("Instagram opened", { account: url.pathname.replace(/\//g, "") });
      if (host.endsWith("youtube.com") || host === "youtu.be") return measure("YouTube opened");

      if (url.hostname !== window.location.hostname && !OWN_HOSTS.includes(url.hostname)) {
        if (url.protocol === "http:" || url.protocol === "https:") measure("Other site opened", { site: host });
        return;
      }

      // A link to the same page in another language is the language button.
      const from = localeFromPath(window.location.pathname);
      const to = localeFromPath(url.pathname);
      if (from.code !== to.code) measure("Language chosen", { language: to.code });
    },
    { capture: true },
  );

  return { provide: { measure } };
});
