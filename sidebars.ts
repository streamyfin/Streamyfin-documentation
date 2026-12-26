import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// Docusaurus refuses an empty category, so the other two of the app menu
// (Requests and add-ons, Settings and help) come with their first page.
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
    {
      type: 'category',
      label: 'Watch',
      items: [
        'app/home-and-libraries',
        'app/player',
        'app/subtitles-and-audio',
        'app/skip-segments',
        'app/downloads',
        'app/chromecast',
        'app/tv',
      ],
    },
  ],
  plugin: ['plugin/index'],
  contribute: [
    'contribute/index',
    'contribute/app',
    'contribute/app-code-map',
    'contribute/plugin',
    'contribute/translate',
    'contribute/documentation',
  ],
};

export default sidebars;
