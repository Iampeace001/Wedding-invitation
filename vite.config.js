import { defineConfig } from 'vite';

// WhatsApp only shows a link-preview image from an absolute URL. Set SITE_URL at build
// time (Vercel and Netlify production URLs are picked up automatically).
function siteUrl() {
  const raw = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || (process.env.NETLIFY && process.env.URL) || '';
  if (!raw) return '';
  return (/^https?:\/\//.test(raw) ? raw : `https://${raw}`).replace(/\/+$/, '');
}

export default defineConfig({
  plugins: [{
    name: 'absolute-og-urls',
    transformIndexHtml(html) {
      const base = siteUrl();
      if (!base) return html;
      return html
        .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")\/([^"]*)"/g, `$1${base}/$2"`)
        .replace('<meta property="og:type"', `<meta property="og:url" content="${base}/"/>\n<meta property="og:type"`);
    },
  }],
});
