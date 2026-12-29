---
title: Un serveur derrière une passerelle
description: Donner à Streamyfin les en-têtes que Cloudflare Access, Pangolin ou votre propre proxy demande avant de laisser passer vers Jellyfin.
---

Certains serveurs sont derrière une passerelle, comme Cloudflare Access ou Pangolin, qui arrête chaque visiteur avant Jellyfin. Dans un navigateur, vous passez par sa page de connexion. Une application ne peut pas le faire : elle doit envoyer une clé avec chaque requête, dans des en-têtes HTTP.

Si vous ne gérez pas le serveur, demandez le nom et la valeur de ces en-têtes à la personne qui s'en occupe.

## Créer la clé sur la passerelle

- Cloudflare Access : créez un [jeton de service](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/), puis autorisez-le dans une règle de votre application Jellyfin dont l'action est Service Auth. Vous obtenez un Client ID et un Client Secret.
- Pangolin : créez un [jeton d'accès](https://docs.pangolin.net/manage/access-control/links) pour votre ressource Jellyfin. Vous obtenez l'identifiant du jeton et le jeton.
- Un autre proxy : choisissez un nom d'en-tête et une valeur secrète, et faites en sorte que le proxy laisse passer les requêtes qui les portent.

## La saisir dans l'application

Faites-le avant la première connexion, car même la première requête doit porter les en-têtes :

1. Sur le premier écran, saisissez l'adresse de votre serveur, en commençant par `https://`. Sans cela, l'application essaie `http` quand `https` ne répond pas, et quelqu'un sur le réseau pourrait lire votre clé.
2. Appuyez sur **Avancé : en-têtes personnalisés**.
3. Appuyez sur **Ajouter un préréglage** et choisissez Cloudflare Zero Trust ou Pangolin. Les noms des en-têtes sont remplis. Pour une autre passerelle, appuyez sur **Ajouter un en-tête** et saisissez le nom vous-même.
4. Saisissez les valeurs, puis appuyez sur **Terminé**.
5. Appuyez sur **Connexion**, puis [connectez-vous](./connect.md#sign-in) comme d'habitude.

![Le formulaire des en-têtes personnalisés, avec le préréglage Cloudflare Zero Trust](/img/shots/app/behind-a-gateway-1.webp)

Sur une TV, **Avancé : en-têtes personnalisés** se trouve sur l'écran où vous saisissez l'adresse.

L'application envoie ces en-têtes avec tout ce qu'elle demande à votre serveur Jellyfin, images et vidéos comprises. Aucun autre site ne les reçoit, sauf si vous [les partagez avec Seerr, Streamystats ou Marlin](#seerr-streamystats-and-marlin). Les valeurs sont gardées dans le stockage sécurisé de votre appareil.

## La changer plus tard

- Connecté : ouvrez **Réglages**, puis **Réseau**. Les en-têtes sont sous **En-têtes personnalisés**, sur un téléphone comme sur une TV.
- Déconnecté, par exemple parce que la clé a changé : sur le premier écran, glissez votre serveur vers la gauche sous **Serveurs précédents** et appuyez sur la clé.

## Seerr, Streamystats et Marlin {#seerr-streamystats-and-marlin}

Si ces services sont aussi derrière une passerelle, chacun a son propre choix **En-têtes personnalisés** dans **Réglages**, puis **Intégrations**, sur un téléphone comme sur une TV :

- **Jellyfin** envoie les mêmes en-têtes que pour votre serveur. Ne le choisissez que si le service est derrière la même passerelle.
- **Personnalisé** envoie ses propres en-têtes.
- **Aucun** n'envoie rien. C'est le choix par défaut.

## Ce qui ne marche pas {#what-does-not-work}

- Une passerelle qui n'a qu'une page de connexion. L'application n'affiche jamais cette page.
- **Se connecter avec SSO / clé d'accès**. Ce bouton ouvre votre serveur dans le navigateur, qui n'envoie pas vos en-têtes. Si la passerelle n'a pas de page de connexion pour laisser passer le navigateur, utilisez votre mot de passe, ou [approuvez un code Connexion rapide](./connect.md#with-quick-connect) sur un appareil déjà connecté.
- L'en-tête `Authorization`. L'application s'en sert pour parler à Jellyfin, elle ignore donc le vôtre. Choisissez un autre nom d'en-tête sur votre proxy.
- Chromecast. Il va chercher la vidéo sur votre serveur lui-même, sans vos en-têtes, et la passerelle l'arrête.

Chez vous, une [adresse locale](./connect.md#use-a-local-address-at-home) joint le serveur sans passer par la passerelle. L'application ne lui envoie aucun en-tête personnalisé.
