import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Streamyfin',
  tagline: 'A modern Jellyfin client built with Expo for seamless streaming on iOS and Android',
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
  projectName: 'Streamyfin-documentation', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/streamyfin/Streamyfin-documentation/blob/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/web-app-manifest-512x512.png',
    navbar: {
      title: 'Streamyfin Documentation',
      logo: {
        alt: 'Streamyfin',
        src: 'img/logo.svg',
      },
      items: [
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
