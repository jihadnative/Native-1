// Keep the existing inquiry inbox working while the site runs on Cloudflare.
// Only form submissions use Netlify; pages and assets are served by Cloudflare.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.native.works' ||
        (url.hostname === 'native.works' && url.protocol === 'http:')) {
      url.hostname = 'native.works';
      url.protocol = 'https:';
      return new Response(null, { status: 301, headers: {
        Location: url.toString(),
        'Strict-Transport-Security': 'max-age=31536000'
      } });
    }
    let response;
    if (request.method === 'POST' && url.pathname === '/') {
      const upstream = new URL('https://native-studio.netlify.app/');
      response = await fetch(new Request(upstream, request));
    } else {
      // Disable automatic HTML redirects so the existing 200 rewrites
      // keep clean URLs. Select the home page explicitly for the root.
      if (url.pathname === '/') url.pathname = '/index.html';
      response = await env.ASSETS.fetch(new Request(url, request));
    }
    const headers = new Headers(response.headers);
    headers.set('Strict-Transport-Security', 'max-age=31536000');
    if (url.hostname.endsWith('.workers.dev')) headers.set('X-Robots-Tag', 'noindex');
    return new Response(response.body, {
      status: response.status, statusText: response.statusText, headers
    });
  }
};
