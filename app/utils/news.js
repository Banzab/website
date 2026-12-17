// Shared helpers for news posts: the list query fields, dates, YouTube links
// and the picture shown on a post's card.

// Fields every list of posts needs. `coverImage` is the first picture in the
// post body and `links` are the links in its text (used to spot a video).
export const NEWS_CARD_FIELDS = `
  _id,
  title,
  slug,
  description,
  date,
  category,
  "coverImage": content[_type == "image"][0]{ asset, crop, hotspot, alt },
  "links": content[_type == "block"].markDefs[_type == "link"].href
`;

export function formatNewsDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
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

// What a post's card shows: its first picture, else the cover of the video it
// links to, else nothing (the card then draws a plain labelled tile).
export function newsCover(article) {
  if (article?.coverImage?.asset) {
    return { kind: "image", image: article.coverImage };
  }
  const videoId = (article?.links || []).map(youtubeIdFromUrl).find(Boolean);
  if (videoId) {
    return {
      kind: "video",
      src: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  }
  return { kind: "none" };
}
