---
title: À quoi sert le plugin
description: Ce que le plugin Streamyfin ajoute à votre serveur Jellyfin, ce que l'application fait sans lui, et les versions qui vont ensemble.
---

Le [plugin Streamyfin](https://github.com/streamyfin/jellyfin-plugin-streamyfin) s'adresse à la personne qui gère le serveur Jellyfin. Il règle l'application pour tout le monde et permet au serveur d'envoyer des notifications.

L'application fonctionne sans lui. On peut alors se connecter, regarder, télécharger et diffuser, et chacun choisit ses propres réglages.

## Ce qu'il apporte

- Les réglages de l'application, pour tous. Vous proposez une valeur ou vous la verrouillez, et elle arrive sur chaque appareil. Voir [Régler l'application pour tous](./app-settings.md).
- Des réglages différents pour certains. Un groupe, ou un seul utilisateur, peut avoir ses propres valeurs. Voir [Des réglages différents pour un groupe ou un utilisateur](./targeting.md).
- Votre propre écran d'accueil. Vous choisissez les rangées de l'**Accueil** de l'application, et leur ordre.
- Des notifications. Les nouveaux films et épisodes, ce que les gens regardent, et des alertes pour les administrateurs. Elles arrivent [sur un téléphone ou une tablette](../app/notifications.md).
- D'autres services. Vous donnez une seule fois l'adresse de Seerr, de Streamystats ou de Marlin, et personne n'a à la taper.

Les guides de l'écran d'accueil, des notifications et des autres services ne sont pas encore écrits. D'ici là, lisez [le guide des notifications](https://github.com/streamyfin/jellyfin-plugin-streamyfin/blob/main/NOTIFICATIONS.md) et [les exemples](https://github.com/streamyfin/jellyfin-plugin-streamyfin#configuration-examples) dans son dépôt, en anglais.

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
| **Other** | L'onglet qui s'ouvre en premier, et la sauvegarde |
| **Yaml Editor** | Toute la configuration sous forme de texte |

Ces pages sont en anglais seulement, quelle que soit la langue de votre tableau de bord.
