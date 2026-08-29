export default {
  async fetch(request, env, ctx) {
    // 默认交由 Cloudflare Static Assets 全球边缘高速分发
    const response = await env.ASSETS.fetch(request);
    
    // 如果是 HTML 页面，附带最新强缓存与安全头
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("text/html")) {
      const newHeaders = new Headers(response.headers);
      newHeaders.set("Cache-Control", "public, max-age=3600, must-revalidate");
      newHeaders.set("X-Powered-By", "Cloudflare Edge · Deyi Data");
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders
      });
    }
    
    return response;
  }
};
