// Every pages.dev address of this Cloudflare Pages project (the project alias and each deployment's own
// <hash>.salonote.pages.dev preview address) sends visitors to the real site, keeping the path and query.
const ALIAS = "salonote.pages.dev";
const SITE = "https://salonote.ohm.software";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === ALIAS || url.hostname.endsWith("." + ALIAS)) {
      return new Response(null, {
        status: 301,
        headers: { Location: SITE + url.pathname + url.search, "Cache-Control": "public, max-age=3600" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
