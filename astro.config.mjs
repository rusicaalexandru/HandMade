// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * GitHub Pages serves project sites from /<repo-name>/.
 * In GitHub Actions, GITHUB_REPOSITORY is set automatically, so the base
 * path is derived from the repo name. Locally the site runs at "/".
 *
 * If you rename the repo to <username>.github.io, the base becomes "/"
 * automatically. You can always override it with BASE_PATH.
 */
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserSite = repoName?.toLowerCase().endsWith('.github.io');
const base =
  process.env.BASE_PATH ?? (repoName && !isUserSite ? `/${repoName}` : '/');
const owner = process.env.GITHUB_REPOSITORY_OWNER ?? 'rusicaalexandru';
const site = process.env.SITE_URL ?? `https://${owner}.github.io`;

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // Keep HTML whitespace predictable with Astro 7's new compiler.
  compressHTML: true,
  integrations: [sitemap()],
  image: {
    responsiveStyles: true,
  },
});
