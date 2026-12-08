// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The wiki's address, the repository its pages live in, and the links in the menu.
const wikiUrl = 'https://wiki.oklahomamesh.org';
const repo = 'https://github.com/Oklahoma-Mesh/wiki';
const mainSite = 'https://oklahomamesh.org';
const discord = 'https://okme.sh/discord';

export default defineConfig({
  site: wikiUrl,
  // Old page addresses, so links that were already shared still land.
  redirects: {
    '/guides/repeater-scopes': '/guides/repeater-regions/',
  },
  integrations: [
    starlight({
      title: 'Oklahoma Mesh Wiki',
      description: 'How-to guides and notes from the people who use Oklahoma Mesh, a community MeshCore network.',
      logo: { src: './public/favicon.svg', alt: '' },
      customCss: ['./src/styles/theme.css'],
      // The "Edit page" link at the foot of every page opens GitHub's editor on that page's file.
      editLink: { baseUrl: `${repo}/edit/main/` },
      social: [
        { icon: 'discord', label: 'Discord', href: discord },
        { icon: 'github', label: 'GitHub', href: repo },
      ],
      // A new file in src/content/docs/guides/ shows up under Guides by itself.
      sidebar: [
        { label: 'Welcome', slug: '' },
        { label: 'Add or edit a page', slug: 'contributing' },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        {
          label: 'Oklahoma Mesh',
          items: [
            { label: 'Main website', link: mainSite },
            { label: 'Live map', link: `${mainSite}/network/` },
            { label: 'Discord', link: discord },
          ],
        },
      ],
    }),
  ],
});
