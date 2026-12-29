import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// Docusaurus refuses an empty category, so the last one of the app menu
// (Settings and help) comes with its first page.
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
        'app/music',
        'app/live-tv',
        'app/downloads',
        'app/chromecast',
        'app/tv',
      ],
    },
    {
      type: 'category',
      label: 'Requests and add-ons',
      items: ['app/seerr', 'app/integrations'],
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
