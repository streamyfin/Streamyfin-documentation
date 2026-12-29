---
title: Demander des films et des séries
description: Relier Streamyfin à Seerr pour demander un film ou une série absents de votre serveur, suivre votre demande et signaler un problème.
---

[Seerr](https://github.com/seerr-team/seerr) est un service à part, où vous demandez un film ou une série que le serveur n'a pas encore. Si la personne qui gère votre serveur l'a installé, vous pouvez l'utiliser sans quitter Streamyfin.

## Se connecter à Seerr

Certains serveurs donnent l'adresse de Seerr à l'application, qui vous connecte toute seule. Ouvrez **Recherche** : si vous voyez **Découvrir** à côté de **Bibliothèque**, tout est prêt.

Sinon, sur un téléphone ou une tablette :

1. Ouvrez l'onglet **Plus**, puis **Réglages**, puis **Intégrations**.
2. Sous **Seerr**, entrez l'**URL du serveur** que la personne qui gère le serveur vous a donnée.
3. Si l'application demande un mot de passe, entrez celui de votre compte Jellyfin. Elle n'en demande pas quand le serveur a la Connexion rapide.
4. Appuyez sur **Connexion**. Avec un Seerr plus ancien que la 3.4, ce premier essai peut échouer, et l'application demande alors le mot de passe : entrez-le et appuyez de nouveau sur **Connexion**.

La page montre ensuite combien de demandes vous avez faites et vos limites, si vous en avez.

L'application accepte aussi la **Clé API** de Seerr à la place d'un mot de passe. Cette clé donne tous les droits sur Seerr, donc ne la partagez pas entre utilisateurs.

Les applications pour TV ne peuvent pas se connecter à Seerr depuis leurs réglages. **Découvrir** n'y apparaît que si le serveur donne l'adresse, avec le [plugin Streamyfin](../plugin/index.md).

## Faire une demande

Dans **Recherche**, appuyez sur **Découvrir**. Cherchez un titre, ou parcourez les rangées comme **Tendance** et **Films populaires**. Ouvrez le titre, puis :

- Pour un film, appuyez sur **Demander**.
- Pour une série, appuyez sur **Demander** et choisissez les saisons, ou utilisez le bouton à côté d'une saison. Certains serveurs n'acceptent que des séries entières.

Si une série est déjà dans votre bibliothèque mais qu'il lui manque des saisons, ouvrez sa page et choisissez **Demander plus** : à côté de la saison sur un téléphone, à côté des boutons de lecture sur une TV. L'application ouvre la série dans Seerr, où vous choisissez les saisons. Le bouton est là quand vous êtes connecté à Seerr et que vous avez le droit de demander des séries.

Si votre compte en a le droit, vous pouvez aussi choisir le **Profil de qualité**, le **Dossier racine** et les **Étiquettes** avant d'envoyer la demande. Pour un anime, l'application part de ceux que Seerr réserve aux animes.

## Suivre votre demande

La rangée **Demandes récentes**, dans **Découvrir**, montre les dernières demandes et où elles en sont :

- **En attente** : quelqu'un doit l'approuver.
- **Demandé** : elle est approuvée, et le serveur cherche le titre.
- **En traitement** : le titre se télécharge sur le serveur.
- **Partiellement disponible** : une partie des épisodes est sur le serveur.
- **Disponible** : vous pouvez le regarder.
- **Refusé** : la demande n'a pas été acceptée.

Si vous gérez les demandes, **Approuver** et **Refuser** sont sur la page du titre.

## Savoir quand un titre arrive {#know-when-a-title-arrives}

Sur un téléphone ou une tablette, vous pouvez être prévenu quand un titre arrive sur le serveur, même si vous ne l'avez pas demandé. Ouvrez sa page depuis **Découvrir** et appuyez sur **Me prévenir à son arrivée**. Le bouton affiche alors **Vous serez prévenu** : appuyez de nouveau pour ne plus attendre.

Les titres que vous attendez sont aussi avec [vos autres notifications](./notifications.md), dans **Réglages**, puis **Notifications**.

Il faut le [plugin Streamyfin](../plugin/index.md) 0.70 ou plus récent sur le serveur. Le bouton n'apparaît pas pour un titre déjà présent, pour un titre que vous avez demandé vous-même, ou si vous avez désactivé **Un titre que vous attendez arrive** dans **Notifications**.

## Signaler un problème

Vous pouvez signaler un titre qui est déjà sur le serveur, par exemple quand le son manque :

1. Ouvrez sa page depuis **Découvrir**.
2. Appuyez sur le panneau d'avertissement à côté de **Lecture**.
3. Choisissez ce qui ne va pas, décrivez-le, puis appuyez sur **Soumettre**.

Les personnes qui gèrent Seerr le reçoivent dans Seerr.

## Quand ça ne marche pas {#when-it-does-not-work}

- « Échec de la connexion » : vérifiez l'adresse et le mot de passe. L'application a besoin de Seerr 2.0.0 ou plus récent.
- **Découvrir** a disparu : vous n'êtes plus connecté à Seerr. Retournez dans **Réglages**, puis **Intégrations**. Si le serveur donne l'adresse de Seerr et que **Connexion automatique** est activée, l'application vous connecte à chaque démarrage et chaque fois que vous vous connectez à Jellyfin.
- Seerr est derrière une page de connexion : voir [Un serveur derrière une passerelle](./behind-a-gateway.md#seerr-streamystats-and-marlin).
