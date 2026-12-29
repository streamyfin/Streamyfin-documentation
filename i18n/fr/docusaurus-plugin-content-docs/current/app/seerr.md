---
title: Demander des films et des séries
description: Relier Streamyfin à Seerr pour demander un film ou une série absents de votre serveur, suivre votre demande et signaler un problème.
---

[Seerr](https://github.com/seerr-team/seerr) est un service à part, où vous demandez un film ou une série que le serveur n'a pas encore. Si la personne qui gère votre serveur l'a installé, vous pouvez l'utiliser sans quitter Streamyfin.

## Se connecter à Seerr

Certains serveurs donnent l'adresse de Seerr à l'application, qui vous connecte toute seule. Ouvrez **Recherche** : si vous voyez **Découvrir** à côté de **Bibliothèque**, tout est prêt.

Sinon, sur un téléphone ou une tablette :

1. Ouvrez **Paramètres**, puis **Extensions**, puis **Seerr**.
2. Entrez l'**URL du serveur** que la personne qui gère le serveur vous a donnée.
3. Si l'application demande un mot de passe, entrez celui de votre compte Jellyfin. Elle n'en demande pas quand le serveur a la Connexion rapide.
4. Appuyez sur **Connexion**. Avec un Seerr plus ancien que la 3.4, ce premier essai peut échouer, et l'application demande alors le mot de passe : entrez-le et appuyez de nouveau sur **Connexion**.

La page montre ensuite combien de demandes vous avez faites et vos limites, si vous en avez.

L'application accepte aussi la **Clé API** de Seerr à la place d'un mot de passe. Cette clé donne tous les droits sur Seerr, donc ne la partagez pas entre utilisateurs.

Les applications pour TV n'ont pas de page pour cela. **Découvrir** n'y apparaît que si le serveur donne l'adresse, avec le [plugin Streamyfin](../plugin/index.md).

## Faire une demande

Dans **Recherche**, appuyez sur **Découvrir**. Cherchez un titre, ou parcourez les rangées comme **Tendance** et **Films populaires**. Ouvrez le titre, puis :

- Pour un film, appuyez sur **Demander**.
- Pour une série, appuyez sur **Demander** et choisissez les saisons, ou utilisez le bouton à côté d'une saison. Certains serveurs n'acceptent que des séries entières.

Si votre compte en a le droit, vous pouvez aussi choisir le **Profil de qualité**, le **Dossier racine** et les **Étiquettes** avant d'envoyer la demande.

## Suivre votre demande

La rangée **Demandes récentes**, dans **Découvrir**, montre les dernières demandes et où elles en sont :

- **En attente** : quelqu'un doit l'approuver.
- **Demandé** : elle est approuvée, et le serveur cherche le titre.
- **En traitement** : le titre se télécharge sur le serveur.
- **Partiellement disponible** : une partie des épisodes est sur le serveur.
- **Disponible** : vous pouvez le regarder.
- **Refusé** : la demande n'a pas été acceptée.

Si vous gérez les demandes, **Approuver** et **Refuser** sont sur la page du titre.

## Signaler un problème

Vous pouvez signaler un titre qui est déjà sur le serveur, par exemple quand le son manque :

1. Ouvrez sa page depuis **Découvrir**.
2. Appuyez sur le panneau d'avertissement à côté de **Lecture**.
3. Choisissez ce qui ne va pas, décrivez-le, puis appuyez sur **Soumettre**.

Les personnes qui gèrent Seerr le reçoivent dans Seerr.

## Quand ça ne marche pas {#when-it-does-not-work}

- « Échec de la connexion » : vérifiez l'adresse et le mot de passe. L'application a besoin de Seerr 2.0.0 ou plus récent.
- **Découvrir** a disparu : vous n'êtes plus connecté à Seerr. Retournez dans **Paramètres**, **Extensions**, **Seerr**. Avec **Connexion automatique** activée, l'application vous connecte à chaque démarrage.
- Seerr est derrière une page de connexion : voir [Un serveur derrière une passerelle](./behind-a-gateway.md#seerr-streamystats-and-marlin).
