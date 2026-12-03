// Keep the existing inquiry inbox working while the site runs on Cloudflare.
// Only form submissions use Netlify; pages and assets are served by Cloudflare.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'POST' && url.pathname === '/') {
      const upstream = new URL('https://native-studio.netlify.app/');
      return fetch(new Request(upstream, request));
    }
    // HTML handling is disabled so Netlify's existing 200 rewrites keep
    // their clean URLs; explicitly select the home page for the root.
    if (url.pathname === '/') {
      url.pathname = '/index.html';
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  }
};
