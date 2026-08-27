import { defineConfig } from 'vitepress';

// Base path for GitHub Pages project sites is "/<repo>/".
// Override with DOCS_BASE when deploying elsewhere (e.g. a custom domain → "/").
const base = process.env.DOCS_BASE ?? '/QANexus-docs/';

export default defineConfig({
  base,
  lang: 'en-US',
  title: 'ATiP Docs',
  description:
    'Documentation for ATiP — the Autonomous AI Test Intelligence Platform. Step-by-step guides for every feature.',
  lastUpdated: true,
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon.png` }],
    ['meta', { name: 'theme-color', content: '#7c3aed' }],
  ],
  themeConfig: {
    logo: '/favicon.png',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/getting-started' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Getting started',
          items: [{ text: 'Overview', link: '/guide/getting-started' }],
        },
        {
          text: 'Core features',
          items: [
            { text: 'Projects', link: '/guide/projects' },
            { text: 'Environments', link: '/guide/environments' },
            { text: 'Business Context', link: '/guide/business-context' },
            { text: 'Scenarios', link: '/guide/scenarios' },
            { text: 'Explorer', link: '/guide/explorer' },
          ],
        },
        {
          text: 'Running & analyzing',
          items: [
            { text: 'Executions', link: '/guide/executions' },
            { text: 'Reports', link: '/guide/reports' },
            { text: 'AI Insights', link: '/guide/ai-insights' },
            { text: 'Agent Monitor', link: '/guide/agents' },
            { text: 'Notifications', link: '/guide/notifications' },
          ],
        },
        {
          text: 'Administration',
          items: [
            { text: 'Administration', link: '/guide/administration' },
            { text: 'API keys & CI', link: '/guide/api-keys' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/valyt2026/QANexus' }],
    search: { provider: 'local' },
    footer: {
      message: 'ATiP — Autonomous AI Test Intelligence Platform',
      copyright: 'Copyright © 2026',
    },
  },
});
