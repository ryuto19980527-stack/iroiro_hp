import { defineConfig } from 'astro/config';

// Production runs on Cloudflare Pages at the domain root.
// GitHub Pages is kept only as a prototype preview under /iroiro_hp.
const isGitHubPagesPreview = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: isGitHubPagesPreview
    ? 'https://ryuto19980527-stack.github.io'
    : 'https://iroiro-hp-cw1.pages.dev',
  base: isGitHubPagesPreview ? '/iroiro_hp' : '/',
});
