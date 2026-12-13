// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// On GitHub, GITHUB_REPOSITORY looks like "owner/repo-name".
// GitHub Pages serves the site at https://owner.github.io/repo-name/,
// so we work out the address from that. Locally it's just "/".
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');

export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  base: repo ? `/${repo}/` : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
