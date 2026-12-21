export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({ ok: true, service: "coreflow-rhythm", version: "2.0" });
    }

    // Serve static assets from ./public (index.html, manifest.json)
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    const isHtml =
      url.pathname === "/" ||
      url.pathname.endsWith("/index.html") ||
      (headers.get("Content-Type") || "").includes("text/html");

    headers.set(
      "Cache-Control",
      isHtml ? "no-cache" : "public, max-age=86400"
    );
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "no-referrer");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
