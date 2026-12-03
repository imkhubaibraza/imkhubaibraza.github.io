// Serves the built site at https://khubaibraza.com only. Any other address that reaches this Worker
// (www., http://, the workers.dev name) gets a permanent redirect to the same path there, so search
// engines see one copy of each page.
const HOST = "khubaibraza.com";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== HOST || url.protocol !== "https:") {
      url.hostname = HOST;
      url.protocol = "https:";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
