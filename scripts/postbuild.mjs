// Cloudflare Pages: production branch is main. Any other branch is a
// preview (development) deployment, so keep it out of search results and
// point its admin screen at that same branch instead of main.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const branch = process.env.CF_PAGES_BRANCH || '';
const isPreview = branch !== '' && branch !== 'main';

if (isPreview) {
  // Block search engines from the development site.
  writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');

  // Admin edits on the development site must commit to this branch,
  // never to production (main).
  const configPath = 'dist/admin/config.yml';
  if (existsSync(configPath)) {
    const config = readFileSync(configPath, 'utf8').replace(
      /^(\s*branch:\s*)main\s*$/m,
      `$1${branch}`,
    );
    writeFileSync(configPath, config);
  }

  // Make it obvious this is not the production site.
  const indexPath = 'dist/index.html';
  if (existsSync(indexPath)) {
    let html = readFileSync(indexPath, 'utf8');
    html = html.replace(
      '</head>',
      '<meta name="robots" content="noindex, nofollow"></head>',
    );
    html = html.replace(
      /<body([^>]*)>/,
      '<body$1><div style="position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#7c2d12;color:#fff;text-align:center;padding:6px 12px;font-size:13px;font-family:sans-serif;">開発環境（本番ではありません）</div>',
    );
    writeFileSync(indexPath, html);
  }
  console.log(`postbuild: preview branch "${branch}" -> noindex + admin branch set`);
} else {
  console.log('postbuild: production build, nothing to adjust');
}
