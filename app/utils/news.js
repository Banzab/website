// Shared helpers for news posts: the list query fields, dates, YouTube links,
// the picture shown on a post's card, and the Kurdish and Arabic versions.
import { newsTranslation } from "~/locales/news";
import { SITE_URL } from "~/utils/seo";
import { withLocale } from "~/utils/locales";

// Fields every list of posts needs. `coverImage` is the first picture in the
// post body and `links` are the links in its text (used to spot a video).
export const NEWS_CARD_FIELDS = `
  _id,
  title,
  slug,
  description,
  date,
  category,
  "coverImage": content[_type == "image"][0]{ _key, asset, crop, hotspot, alt },
  "links": content[_type == "block"].markDefs[_type == "link"].href
`;

// `months` is the list of month names in the page's language (Kurdish or
// Arabic); without it the date is written in English.
export function formatNewsDate(dateString, months) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (months?.length === 12 && !Number.isNaN(date.getTime())) {
    return `${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
  }
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Returns the video id from a YouTube link, or null for any other address.
export function youtubeIdFromUrl(url) {
  if (typeof url !== "string") return null;
  const match = url.match(
    /^https?:\/\/(?:www\.|m\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})(?:[?&#/]|$)/,
  );
  return match ? match[1] : null;
}

// Returns the files of a video kept on this site when the address is one of
// its Full HD files (…/name-1080.mp4), or null for any other address. Beside
// that file sit a lighter one (name-720.mp4), the opening picture the player
// shows (name.jpg) and the cover for cards and link previews (name-cover.jpg).
export function siteVideoFromUrl(url) {
  if (typeof url !== "string" || !url.startsWith(`${SITE_URL}/`)) return null;
  const match = /^(\/[\w\-/]+)-1080\.mp4$/.exec(url.slice(SITE_URL.length));
  if (!match) return null;
  return {
    hd: `${match[1]}-1080.mp4`,
    light: `${match[1]}-720.mp4`,
    poster: `${match[1]}.jpg`,
    cover: `${match[1]}-cover.jpg`,
  };
}

// What a post's card shows: the cover of a video kept on this site, else the
// post's first picture, else the cover of the YouTube video it links to, else
// nothing (the card then shows a drawing made for that post).
export function newsCover(article) {
  const siteVideo = (article?.links || []).map(siteVideoFromUrl).find(Boolean);
  if (siteVideo) {
    return { kind: "video", src: siteVideo.cover, shareSrc: SITE_URL + siteVideo.cover };
  }
  if (article?.coverImage?.asset) {
    return { kind: "image", image: article.coverImage };
  }
  const videoId = (article?.links || []).map(youtubeIdFromUrl).find(Boolean);
  if (videoId) {
    return {
      kind: "video",
      // The full-size cover, for the card. Not every video has one; the card
      // checks and falls back to the post's drawing.
      src: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
      // The medium cover every video has, for link previews on other sites.
      shareSrc: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  }
  return { kind: "none" };
}

// --- Kurdish and Arabic versions (the text is in app/locales/news.js) ---

export function hasNewsTranslation(slug, code) {
  return code === "en" || Boolean(newsTranslation(slug, code));
}

// Text for places that cannot hold the invisible direction marks used inside
// right-to-left sentences: the browser tab, search and sharing tags.
export function plainText(text) {
  return typeof text === "string"
    ? text.replace(/[\u2066\u2069]/g, "").replace(/\u00a0/g, " ")
    : text;
}

// A post's card in the page's language: its heading, its summary and the
// description of its picture.
export function localizeNewsCard(article, code) {
  const translation = newsTranslation(article?.slug?.current, code);
  if (!translation) return article;
  const cover = article.coverImage;
  const coverAlt = cover && translation.images?.[cover._key]?.alt;
  return {
    ...article,
    title: translation.title || article.title,
    description: translation.description || article.description,
    ...(coverAlt ? { coverImage: { ...cover, alt: coverAlt } } : {}),
  };
}

// One translated line turned back into the pieces a paragraph is made of.
// **words** are bold; [words](key) is the link with that key in the English
// paragraph, and may be bold inside: [**words**](key).
function piecesFrom(line) {
  const pieces = [];
  const pattern = /\[(.+?)\]\((\w+)\)|\*\*(.+?)\*\*/g;
  let last = 0;
  for (const match of line.matchAll(pattern)) {
    if (match.index > last) pieces.push({ text: line.slice(last, match.index), marks: [] });
    if (match[2]) {
      const bold = /^\*\*(.+)\*\*$/.exec(match[1]);
      pieces.push({ text: bold ? bold[1] : match[1], marks: bold ? ["strong", match[2]] : [match[2]] });
    } else {
      pieces.push({ text: match[3], marks: ["strong"] });
    }
    last = match.index + match[0].length;
  }
  if (last < line.length) pieces.push({ text: line.slice(last), marks: [] });
  return pieces.map((piece, index) => ({ _type: "span", _key: `t${index}`, ...piece }));
}

// A link to a page of this site, pointed at the same page in the reader's language.
// Pages that stand on their own and pick their language from the end of the
// address (#ckb, #ar) instead of living under /ku and /ar.
// None at present: the gift card page now lives under /ku and /ar like the rest.
const OWN_LANGUAGE_PAGES = [];

function localizedHref(href, code) {
  if (typeof href !== "string" || !href.startsWith(`${SITE_URL}/`)) return href;
  const path = href.slice(SITE_URL.length);
  if (/\.\w{2,4}$/.test(path)) return href; // a file (a video, a picture), not a page
  if (OWN_LANGUAGE_PAGES.includes(path)) return `${href}#${code}`;
  return SITE_URL + withLocale(path, code);
}

// A whole post in the page's language. Pieces without a translated line keep
// their English text, so a post that gains a paragraph still reads in full.
export function localizeArticle(article, code) {
  const translation = newsTranslation(article?.slug?.current, code);
  if (!article || !translation) return article;
  const content = (article.content || []).map((block) => {
    if (block._type === "image") {
      const words = translation.images?.[block._key];
      return words ? { ...block, alt: words.alt || block.alt, caption: words.caption || block.caption } : block;
    }
    const line = translation.blocks?.[block._key];
    if (block._type !== "block" || !line) return block;
    return {
      ...block,
      children: piecesFrom(line),
      markDefs: (block.markDefs || []).map((def) =>
        def._type === "link" ? { ...def, href: localizedHref(def.href, code) } : def,
      ),
    };
  });
  return {
    ...article,
    title: translation.title || article.title,
    description: translation.description || article.description,
    content,
  };
}
