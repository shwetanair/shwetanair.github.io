// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages: derive site and base from the repository when built in Actions.
// - repo named <owner>.github.io  -> base "/"
// - any other repo                -> base "/<repo>"
// Override with SITE_URL / BASE_PATH (repository variables), e.g. for a custom domain:
//   SITE_URL=https://example.com  BASE_PATH=/
const [owner, name] = (process.env.GITHUB_REPOSITORY || '').split('/');
const isUserSite = Boolean(name) && name.toLowerCase() === `${owner}.github.io`.toLowerCase();

const site = process.env.SITE_URL || (owner ? `https://${owner}.github.io` : undefined);
const base = process.env.BASE_PATH || (name && !isUserSite ? `/${name}` : '/');

// https://astro.build/config
export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
