---
title: À quoi sert le plugin
description: Ce que le plugin Streamyfin ajoute à votre serveur Jellyfin, ce que l'application fait sans lui, et les versions qui vont ensemble.
---

Le [plugin Streamyfin](https://github.com/streamyfin/jellyfin-plugin-streamyfin) s'adresse à la personne qui gère le serveur Jellyfin. Il règle l'application pour tout le monde et permet au serveur d'envoyer des notifications.

L'application fonctionne sans lui. On peut alors se connecter, regarder, télécharger et diffuser, et chacun choisit ses propres réglages.

## Ce qu'il apporte

- Les réglages de l'application, pour tous. Vous proposez une valeur ou vous la verrouillez, et elle arrive sur chaque appareil. Voir [Régler l'application pour tous](./app-settings.md).
- Des réglages différents pour certains. Un groupe, ou un seul utilisateur, peut avoir ses propres valeurs. Voir [Des réglages différents pour un groupe ou un utilisateur](./targeting.md).
- Votre propre écran d'accueil. Vous choisissez les rangées de l'**Accueil** de l'application, et leur ordre. Voir [Composer l'écran d'accueil](./home-screen.md).
- Des notifications. Les nouveaux films et épisodes, ce que les gens regardent, et des alertes pour les administrateurs. Elles arrivent [sur un téléphone ou une tablette](../app/notifications.md). Voir [Choisir ce que votre serveur annonce](./notifications.md).
- D'autres services. Vous donnez une seule fois l'adresse de Seerr, de Streamystats ou de Marlin, et personne n'a à la taper. Voir [Brancher Seerr, Streamystats et Marlin](./integrations.md).

## Ce qu'il vous faut

- Jellyfin 10.11.9 ou plus récent, ou Jellyfin 12.
- Un compte administrateur sur ce serveur.
- L'application en version 0.55.0 ou plus récente sur les appareils. Certains réglages demandent la 0.56.0.

Ensuite, [installez-le](./install.md).

## Où il se trouve

Ouvrez le tableau de bord de Jellyfin. **Streamyfin** est dans le menu de gauche, sous **Extensions**. Il a six onglets :

| Onglet | À quoi il sert |
| --- | --- |
| **Application** | Les réglages de l'application, pour tous |
| **Home** | Les rangées de l'écran d'accueil |
| **Targeting** | Les réglages et les notifications d'un groupe ou d'un utilisateur |
| **Notifications** | Ce que le serveur annonce, et à qui |
| **Other** | L'onglet qui s'ouvre en premier, et [la sauvegarde](./backup.md) |
| **Yaml Editor** | [Toute la configuration sous forme de texte](/plugin/yaml-reference.mdx) (en anglais) |

Depuis la version 0.72, ces pages suivent la langue de votre tableau de bord. Ce guide donne leurs noms en anglais.

Si quelque chose ne marche pas, voir [Quand le plugin pose problème](./troubleshooting.md).
