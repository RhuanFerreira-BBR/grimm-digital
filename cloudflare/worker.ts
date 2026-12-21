interface AssetsBinding {
  fetch(request: Request | URL | string): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
}

const CANONICAL_HOST = 'grimmdev.com';

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Canonical apex redirect (backup in case a request hits www directly on the Worker)
    if (url.hostname === `www.${CANONICAL_HOST}`) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // Matching static assets are served directly at the edge before reaching this Worker.
    // Only unmatched paths fall through here so we can serve localized 404 pages with HTTP 404.
    const notFoundPath = url.pathname.startsWith('/pt-br/') ? '/pt-br/404/' : '/404/';
    const notFoundUrl = new URL(notFoundPath, url.origin);
    const notFoundResponse = await env.ASSETS.fetch(new Request(notFoundUrl, request));

    const headers = new Headers(notFoundResponse.headers);
    headers.set('Cache-Control', 'public, max-age=0, must-revalidate');

    return new Response(notFoundResponse.body, {
      status: 404,
      statusText: 'Not Found',
      headers,
    });
  },
};

export default worker;
