---
title: Ce que l'application envoie, et à qui
description: Ce qui sort de votre appareil quand vous utilisez Streamyfin, qui le reçoit, et comment couper chaque envoi.
---

Streamyfin n'a ni comptes ni serveur à lui. L'application parle à votre serveur Jellyfin et aux services que vous ajoutez. Quelques autres services reçoivent aussi quelque chose. Cette page les liste, avec ce qu'ils reçoivent et comment l'arrêter. Elle a été écrite d'après le [code source](https://github.com/streamyfin/streamyfin) de l'application.

## Votre serveur Jellyfin

Votre serveur reçoit votre nom d'utilisateur et votre mot de passe quand vous vous connectez, le nom de votre appareil, la version de l'application, ce que vous lisez et où vous vous arrêtez. La personne qui gère le serveur peut voir ce que vous lisez.

Quand vous vous déconnectez, l'application demande aussi à votre serveur de terminer la session, et sa clé ne marche plus. Si votre serveur ne répond pas à ce moment-là, la clé y reste valable. L'application ne garde la session que pour un compte enregistré avec **Aucune protection** ou avec un **Code PIN**, pour vous reconnecter avec.

## Les services que vous ajoutez

Ils ne reçoivent quelque chose que si leur adresse est dans l'application. Vous la saisissez, ou la personne qui gère votre serveur le fait pour tout le monde :

- [Seerr](./seerr.md) reçoit vos recherches et vos demandes. Il reçoit aussi votre nom d'utilisateur et votre mot de passe Jellyfin, sauf si l'application se connecte sans eux, avec Connexion rapide ou une clé API.
- Les images de **Découvrir** viennent de [TMDB](https://www.themoviedb.org), qui voit alors votre adresse IP, sauf si la personne qui gère Seerr lui en fait garder une copie.
- [Streamystats](./integrations.md#streamystats) reçoit la clé de votre session Jellyfin, et ce que vous tapez dans **Recherche** si vous l'avez choisi comme moteur de recherche.
- [Marlin](./integrations.md#marlin) reçoit ce que vous tapez dans **Recherche**, si vous l'avez choisi comme moteur de recherche.

## Les autres services

### Rapports de plantage

Quand l'application plante ou rencontre une erreur, elle envoie un rapport à ses développeurs par [Sentry](https://sentry.io), sur des serveurs en Allemagne. Le rapport contient :

- l'erreur, et les derniers messages techniques de l'application
- le modèle de votre appareil, la version de son système et celle de l'application
- parfois, l'identifiant que votre serveur donne à une vidéo
- si vous venez d'ouvrir une notification, son titre, où certains serveurs mettent le nom du film ou de la série

L'application retire l'adresse de votre serveur, les clés d'accès et les noms des fichiers vidéo, audio et image. Elle n'enregistre ni votre écran ni les boutons que vous touchez.

Sentry reçoit aussi un signal quand vous utilisez l'application, qui dit si elle a planté. Il sert aux développeurs à savoir combien d'utilisations se passent bien.

C'est activé au départ. Désactivez **Rapports de plantage**, dans **Réglages**, puis **Journaux et diagnostic**, pour arrêter les deux. L'écran de bienvenue de l'application a le même interrupteur. S'il affiche **Désactivé par l'administrateur**, la personne qui gère le serveur a choisi pour tout le monde.

### Récompenses

Sur la page d'un film ou d'une série, l'application demande ses récompenses à [Wikidata](https://www.wikidata.org). Elle envoie le numéro IMDb du titre. Comme tout site web, Wikidata voit aussi votre adresse IP.

C'est activé au départ. Désactivez **Récompenses via Wikidata**, dans **Réglages**, puis **Intégrations**, pour l'arrêter.

### Notifications

Sur un téléphone ou une tablette, si vous acceptez les notifications, l'application demande une adresse pour votre appareil à [Expo](https://expo.dev), le service qui les achemine. Elle donne ensuite cette adresse à votre serveur Jellyfin, avec la langue de l'application. Elle le fait même si votre serveur n'envoie jamais de notification.

Si votre serveur a [le plugin Streamyfin](../plugin/index.md), ses notifications passent par Expo, puis par Apple ou Google. Leur texte peut contenir le titre d'un film ou le nom d'un compte. Une affiche dans une notification leur donne aussi l'adresse de votre serveur, sauf si vous le joignez avec des [en-têtes personnalisés](./behind-a-gateway.md).

Pour en recevoir moins, [choisissez celles que vous voulez](./notifications.md). Pour les arrêter toutes, refusez les notifications de Streamyfin dans les réglages de votre téléphone. Si vous les aviez acceptées avant, cela ne fait que les masquer : votre serveur garde l'adresse et peut encore envoyer leur texte à Expo. Pour faire retirer aussi l'adresse, fermez complètement l'application, rouvrez-la et déconnectez-vous. L'application demande alors à votre serveur de l'oublier, ce qui ne marche que si le serveur répond à ce moment-là. Vous pouvez vous reconnecter ensuite.

### OpenSubtitles

Cela ne vous concerne que si l'application a [une clé API](./settings.md#openSubtitlesApiKey) : celle que vous avez saisie, ou celle que la personne qui gère le serveur donne à tout le monde avec le plugin. Quand votre serveur ne trouve pas de sous-titres, l'application interroge OpenSubtitles directement. Elle envoie la clé, la langue, et le numéro IMDb du titre, ou son nom et son année. Pour un épisode, elle envoie aussi les numéros de saison et d'épisode.

Désactivez **Rechercher sur OpenSubtitles**, dans **Réglages**, puis **Audio et sous-titres**, pour l'arrêter. La clé reste dans l'application.

### Chromecast

Quand vous [castez une vidéo ou un morceau](./chromecast.md), l'application donne au Chromecast son titre, son résumé s'il y en a un, une image, et son adresse sur votre serveur avec la clé qui l'ouvre. Le Chromecast va ensuite le chercher sur votre serveur.

### Bandes-annonces et liens

Une bande-annonce s'ouvre hors de l'application, sur YouTube par exemple. Les liens que votre serveur ajoute sous **Liens personnalisés** ouvrent leur propre site, dans le navigateur.

## Ce qui reste sur votre appareil

- Votre position. L'application ne la demande que pour lire le nom de votre réseau Wi-Fi, quand vous utilisez [une adresse locale chez vous](./connect.md#use-a-local-address-at-home).
- La caméra. L'application ne l'ouvre que pour lire le code d'[une TV qui se connecte](./sign-in-on-tv.md), et ne garde aucune image.
- Les [journaux](./troubleshooting.md#get-the-logs), tant que vous ne les exportez pas. Seuls leurs derniers messages partent avec un rapport de plantage, nettoyés comme décrit plus haut.

## Signaler un problème de sécurité {#report-a-security-problem}

N'ouvrez pas de signalement public. Écrivez en anglais à [developer@streamyfin.app](mailto:developer@streamyfin.app). La [politique de sécurité](https://github.com/streamyfin/streamyfin/security/policy) dit quoi mettre dans le message.
