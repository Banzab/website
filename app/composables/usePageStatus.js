// Tells search engines the truth about a page built from the content system:
// 404 when the address has nothing behind it, 503 when the content could not
// be loaded just now (so the page is tried again rather than dropped).
export function usePageStatus({ missing, failed }) {
  if (!import.meta.server) return;
  const event = useRequestEvent();
  if (!event) return;
  if (failed) setResponseStatus(event, 503);
  else if (missing) setResponseStatus(event, 404);
}
