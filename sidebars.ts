import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// Docusaurus refuses an empty category, so the other three of the app menu
// (Watch, Requests and add-ons, Settings and help) come with their first page.
const sidebars: SidebarsConfig = {
  app: [
    {
      type: 'category',
      label: 'Get started',
      collapsed: false,
      items: [
        'app/index',
        'app/install',
        'app/connect',
        'app/sign-in-on-tv',
        'app/behind-a-gateway',
      ],
    },
  ],
  plugin: ['plugin/index'],
  contribute: ['contribute/index', 'contribute/documentation'],
};

export default sidebars;
