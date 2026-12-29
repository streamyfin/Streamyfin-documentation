import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import locales from './locales.json';
import versions from './pinned-versions.json';
import frenchSpaces from './src/remark/french-spaces';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const appVersion = versions.app.replace(/^v/, '');

const config: Config = {
  title: 'Streamyfin',
  tagline: 'Your Jellyfin library, beautifully at home on every screen',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // The deploy workflow reads both from the GitHub Pages settings, so the site
  // keeps working when its custom domain changes. Locally it is served from '/'.
  url: process.env.SITE_ORIGIN || 'https://docs.streamyfin.app',
  baseUrl: `${process.env.SITE_BASE_PATH ?? ''}/`,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'streamyfin', // Usually your GitHub org/user name.
  projectName: 'streamyfin-documentation', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    // .md is plain Markdown, only .mdx can run code
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales,
  },

  plugins: [
    // Lets a page import a file of reference/ as text
    () => ({
      name: 'yaml-as-text',
      configureWebpack: () => ({
        module: {rules: [{test: /\.yml$/, type: 'asset/source'}]},
      }),
    }),
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
        indexBlog: true,
        language: locales,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          remarkPlugins: [frenchSpaces],
          editUrl:
            'https://github.com/streamyfin/streamyfin-documentation/blob/main/',
          editLocalizedFiles: true,
        },
        blog: {
          routeBasePath: 'blog',
          blogTitle: 'Streamyfin blog',
          blogDescription: 'What is new in the Streamyfin app and plugin',
          blogSidebarTitle: 'All posts',
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {type: ['rss', 'atom']},
          editUrl:
            'https://github.com/streamyfin/streamyfin-documentation/blob/main/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    navbar: {
      // No title: the logo carries the name
      logo: {
        alt: 'Streamyfin',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
      },
      items: [
        {type: 'docSidebar', sidebarId: 'app', label: 'Use the app'},
        {type: 'docSidebar', sidebarId: 'plugin', label: 'Set up your server'},
        {type: 'docSidebar', sidebarId: 'contribute', label: 'Contribute'},
        {to: '/blog', label: 'Blog'},
        {type: 'localeDropdown', position: 'right'},
        {
          href: 'https://github.com/streamyfin/streamyfin',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/streamyfin/streamyfin',
            },
            {
              label: 'Website',
              href: 'https://streamyfin.app',
            },
            {
              label: 'Discord',
              href: 'https://discord.streamyfin.app',
            },
          ],
        },
        {
          title: 'GitHub',
          items: [
            {
              label: 'View Open Issues',
              href: 'https://github.com/streamyfin/streamyfin/issues',
            },
            {
              label: 'Request a feature',
              href: 'https://github.com/streamyfin/streamyfin/issues/new?template=feature_request.yml',
            },
            {
              label: 'Report a bug',
              href: 'https://github.com/streamyfin/streamyfin/issues/new?template=issue_report.yml',
            },
          ],
        },
        {
          title: 'Documented versions',
          items: [
            {
              label: `App ${appVersion}`,
              href: `https://github.com/streamyfin/streamyfin/releases/tag/${versions.app}`,
            },
            {
              label: `Plugin ${versions.plugin}`,
              href: `https://github.com/streamyfin/jellyfin-plugin-streamyfin/releases/tag/${versions.plugin}`,
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Streamyfin. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
