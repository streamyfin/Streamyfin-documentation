import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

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
        'app/audiobooks',
        'app/live-tv',
        'app/downloads',
        'app/chromecast',
        'app/syncplay',
        'app/tv',
      ],
    },
    {
      type: 'category',
      label: 'Requests and add-ons',
      items: ['app/seerr', 'app/integrations'],
    },
    {
      type: 'category',
      label: 'Settings and help',
      items: [
        'app/settings',
        'app/notifications',
        'app/troubleshooting',
        'app/privacy',
        'app/faq',
      ],
    },
  ],
  plugin: [
    'plugin/index',
    'plugin/install',
    'plugin/app-settings',
    'plugin/targeting',
    'plugin/home-screen',
    'plugin/notifications',
    'plugin/send-notifications',
    'plugin/integrations',
    'plugin/backup',
    'plugin/yaml-reference',
    'plugin/troubleshooting',
  ],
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
