---
title: Se connecter à votre serveur
description: Saisir l'adresse du serveur, se connecter avec un mot de passe ou Connexion rapide, garder plusieurs comptes et utiliser une adresse locale chez soi.
---

Cette page parle des téléphones et des tablettes. Pour une TV, voyez [Se connecter sur une TV](./sign-in-on-tv.md).

## Saisir l'adresse de votre serveur

![Le premier écran de l'application, avec une adresse de serveur saisie](/img/shots/app/connect-1.webp)

1. Saisissez l'adresse avec laquelle vous ouvrez Jellyfin dans un navigateur, par exemple `https://jellyfin.example.com`. Ajoutez le port s'il y en a un, comme dans `http://192.168.1.100:8096`.
2. Appuyez sur **Connexion**.

Sans `https://` ni `http://`, l'application essaie `https`, puis `http`.

Chez vous, vous pouvez aussi appuyer sur **Rechercher des serveurs locaux** et choisir votre serveur dans la liste. La recherche trouve les serveurs du même réseau qui répondent sur le port 8096. Si le vôtre n'y est pas, saisissez son adresse.

Si votre serveur demande une page de connexion ou un en-tête en plus avant Jellyfin, lisez [Un serveur derrière une passerelle](./behind-a-gateway.md) avant de vous connecter, et saisissez l'adresse avec `https://`.

## Se connecter {#sign-in}

Avec un mot de passe, saisissez votre nom d'utilisateur et votre mot de passe, puis appuyez sur **Se connecter**.

Avec Connexion rapide (Quick Connect), il n'y a pas de mot de passe à saisir, mais il faut un autre appareil déjà connecté au serveur :

1. Appuyez sur le bouton avec un téléphone et un cadenas, à côté de **Se connecter**. Un code à six chiffres s'affiche.
2. Sur l'autre appareil, approuvez le code. Dans Streamyfin, ouvrez **Paramètres**, appuyez sur **Autoriser une connexion rapide** et saisissez-le. Sur la page web de Jellyfin, ouvrez votre menu utilisateur, puis Quick Connect.
3. L'application se connecte toute seule, avec le compte qui a approuvé le code.

Connexion rapide est un réglage du serveur. Si l'application ne peut pas la lancer, demandez à la personne qui gère le serveur de l'activer.

## Garder plusieurs comptes {#keep-several-accounts}

Activez **Enregistrer ce compte** avant de vous connecter, avec un mot de passe ou avec Connexion rapide. L'application demande ensuite comment protéger le compte :

- **Aucune protection** : un appui suffit pour se connecter.
- **Code PIN** : vous choisissez quatre chiffres, demandés à chaque fois.
- **Confirmer le mot de passe** : votre mot de passe Jellyfin est demandé à chaque fois.

![Le choix d'un compte sur un serveur enregistré](/img/shots/app/connect-2.webp)

Pour changer de compte, ouvrez **Paramètres** et appuyez sur **Déconnexion**. Votre serveur se trouve alors sous **Serveurs précédents** : appuyez dessus, puis choisissez un compte ou appuyez sur **Ajouter un compte**.

Si vous oubliez le code, appuyez sur **Code PIN oublié ?**. Le compte enregistré est retiré de cet appareil, et vous vous reconnectez comme la première fois.

## Utiliser une adresse locale chez vous {#use-a-local-address-at-home}

Si votre serveur a une adresse pour la maison et une autre pour l'extérieur, l'application peut passer de l'une à l'autre :

1. Connectez-vous avec l'adresse de l'extérieur.
2. Ouvrez **Paramètres**, puis **Réseau**, et activez **Basculement automatique à la maison**. L'application demande votre position : les téléphones ne donnent le nom d'un réseau Wi-Fi qu'aux applications qui y ont accès.
3. Sous **URL locale**, saisissez l'adresse de la maison, par exemple `http://192.168.1.100:8096`.
4. Connecté au Wi-Fi de la maison, appuyez sur le bouton qui ajoute son nom.

Sur ce Wi-Fi, l'application utilise maintenant l'adresse de la maison, et elle reprend celle de l'extérieur quand vous partez. Le changement peut prendre jusqu'à vingt secondes. **URL active**, en haut de la même page, montre l'adresse utilisée.

Les applications pour TV n'ont pas ce réglage.

## Quand la connexion échoue {#when-it-does-not-connect}

- « Impossible de se connecter au serveur » : ouvrez la même adresse dans le navigateur du même appareil. Si elle échoue aussi, le problème vient de l'adresse, du réseau ou du serveur.
- « Serveur Jellyfin non pris en charge découvert » : le serveur est plus ancien que Jellyfin 10.10, il faut le mettre à jour.
- « Nom d'utilisateur ou mot de passe invalide » : le serveur a répondu, seul le compte est faux.
