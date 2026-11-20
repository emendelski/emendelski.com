import {existsSync, readFileSync} from 'node:fs';
import path from 'node:path';

import {defineConfig} from 'vite';

const root = import.meta.dirname;

// One code base, one Vite build per site: `vite build --mode <site>`.
const sites = {
  emendelski: {
    url: 'https://emendelski.com/',
    name: 'Kamil Mendelski',
  },
  frontlabs: {
    url: 'https://frontlabs.pl/',
    name: 'FrontLabs',
  },
};

// Files that differ per site but must keep fixed names in the site root.
function siteFiles(site) {
  const {url, name} = sites[site];

  return {
    name: 'site-files',
    generateBundle() {
      const files = {
        'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`,
        'sitemap.xml':
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          `  <url><loc>${url}</loc></url>\n` +
          '</urlset>\n',
        'site.webmanifest': `${JSON.stringify(
          {
            name,
            short_name: name,
            icons: [
              {src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png'},
              {src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png'},
            ],
            theme_color: '#0f2027',
            background_color: '#0f2027',
            display: 'standalone',
          },
          null,
          2,
        )}\n`,
      };
      const ogImage = path.join(root, 'sites', site, 'og-image.png');

      if (existsSync(ogImage)) {
        files['og-image.png'] = readFileSync(ogImage);
      }

      for (const [fileName, source] of Object.entries(files)) {
        this.emitFile({type: 'asset', fileName, source});
      }
    },
  };
}

export default defineConfig(({mode}) => {
  const site = mode in sites ? mode : 'emendelski';

  return {
    root: path.join(root, 'sites', site),
    publicDir: path.join(root, 'public'),
    css: {
      transformer: 'lightningcss',
    },
    build: {
      outDir: path.join(root, 'dist', site),
      emptyOutDir: true,
      cssMinify: 'lightningcss',
    },
    plugins: [siteFiles(site)],
  };
});
