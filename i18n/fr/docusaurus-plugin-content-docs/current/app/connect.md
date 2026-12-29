---
title: Se connecter à votre serveur
description: Saisir l'adresse du serveur, se connecter avec un mot de passe, Connexion rapide, SSO ou une clé d'accès, garder plusieurs comptes et utiliser une adresse locale chez soi.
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

### Avec un mot de passe {#with-a-password}

Saisissez votre nom d'utilisateur et votre mot de passe, puis appuyez sur **Se connecter**.

### Avec Connexion rapide {#with-quick-connect}

Avec Connexion rapide (Quick Connect), il n'y a pas de mot de passe à saisir, mais il faut un autre appareil déjà connecté au serveur :

1. Appuyez sur le bouton avec un téléphone et un cadenas, à côté de **Se connecter**. Un code à six chiffres s'affiche.
2. Sur l'autre appareil, approuvez le code. Dans Streamyfin, ouvrez l'onglet **Plus**, puis **Réglages**, appuyez sur votre nom en haut, puis sur **Autoriser une connexion rapide**, et saisissez-le. Sur la page web de Jellyfin, ouvrez votre menu utilisateur, puis Quick Connect.
3. L'application se connecte toute seule, avec le compte qui a approuvé le code.

Un administrateur qui approuve un code dans Streamyfin peut connecter quelqu'un d'autre : **Utilisateur**, au-dessus du code, indique de quel compte il s'agit. Le code ne part alors pas tout seul : appuyez sur **Autoriser**.

Connexion rapide est un réglage du serveur. Si elle est désactivée, demandez à la personne qui gère le serveur de l'activer.

### Avec SSO ou une clé d'accès {#with-sso-or-a-passkey}

Si votre serveur permet de se connecter avec un autre service ou avec une clé d'accès (passkey), passez par sa propre page web :

1. Appuyez sur **Se connecter avec SSO / clé d'accès**. La page de votre serveur s'ouvre dans le navigateur.
2. Connectez-vous comme d'habitude, puis approuvez le code, déjà rempli.
3. Revenez dans l'application si le navigateur ne se ferme pas tout seul. Vous êtes connecté.

Si vous arrivez sur l'accueil de Jellyfin après la connexion, fermez le navigateur : l'application rouvre la page avec le code.

Cela passe aussi par Connexion rapide, qui doit donc être activée sur le serveur. Les applications pour TV n'ont pas ce bouton : là, [votre téléphone approuve le code](./sign-in-on-tv.md).

## Garder plusieurs comptes {#keep-several-accounts}

Activez **Enregistrer ce compte** avant de vous connecter, quelle que soit la façon choisie. L'application demande ensuite comment protéger le compte :

- **Aucune protection** : un appui suffit pour se connecter.
- **Code PIN** : vous choisissez quatre chiffres, demandés à chaque fois.
- **Confirmer le mot de passe** : votre mot de passe Jellyfin est demandé à chaque fois.

![Le choix d'un compte sur un serveur enregistré](/img/shots/app/connect-2.webp)

Pour changer de compte, ouvrez l'onglet **Plus**, puis **Réglages**, appuyez sur votre nom en haut, puis sur **Déconnexion**. Votre serveur se trouve alors sous **Serveurs précédents** : appuyez dessus, puis choisissez un compte ou appuyez sur **Ajouter un compte**.

Si vous oubliez le code, appuyez sur **Code PIN oublié ?**. Le compte enregistré est retiré de cet appareil, et vous vous reconnectez comme la première fois.

## Utiliser une adresse locale chez vous {#use-a-local-address-at-home}

Si votre serveur a une adresse pour la maison et une autre pour l'extérieur, l'application peut passer de l'une à l'autre :

1. Connectez-vous avec l'adresse de l'extérieur.
2. Ouvrez l'onglet **Plus**, puis **Réglages**, puis **Réseau**, et activez **Basculement automatique à la maison**. L'application demande votre position : les téléphones ne donnent le nom d'un réseau Wi-Fi qu'aux applications qui y ont accès.
3. Sous **URL locale**, saisissez l'adresse de la maison, par exemple `http://192.168.1.100:8096`.
4. Connecté au Wi-Fi de la maison, appuyez sur le bouton qui ajoute son nom.

Sur ce Wi-Fi, l'application utilise maintenant l'adresse de la maison, et elle reprend celle de l'extérieur quand vous partez. Le changement peut prendre jusqu'à vingt secondes. **URL active**, en haut de la même page, montre l'adresse utilisée.

Les applications pour TV n'ont pas ce réglage.

## Envoyer un lien vers votre serveur {#send-a-link-to-your-server}

Si vous gérez le serveur, vous pouvez éviter aux autres de saisir son adresse. Envoyez-leur un lien comme celui-ci, avec votre adresse après `server=` :

```text
streamyfin://login?server=https://jellyfin.example.com
```

Sur un appareil où l'application est installée, le lien l'ouvre, la connecte à votre serveur, et il ne reste qu'à s'identifier. Il ne change rien pour quelqu'un qui est déjà connecté.

Si votre adresse commence par `https://`, gardez-le dans le lien. Sans lui, l'application se rabat sur `http://`, qui n'est pas chiffré, quand `https://` échoue.

## Quand la connexion échoue {#when-it-does-not-connect}

- « Impossible de se connecter au serveur » : ouvrez la même adresse dans le navigateur du même appareil. Si elle échoue aussi, le problème vient de l'adresse, du réseau ou du serveur.
- « Serveur Jellyfin non pris en charge découvert » : le serveur est plus ancien que Jellyfin 10.10, il faut le mettre à jour.
- « Cette adresse a répondu en https, mais pas comme un serveur Jellyfin » : autre chose a répondu, souvent une [passerelle](./behind-a-gateway.md) qui a refusé vos en-têtes personnalisés. Vérifiez l'adresse et les en-têtes.
- « La connexion rapide est désactivée » : la personne qui gère le serveur peut l'activer dans le tableau de bord de Jellyfin. En attendant, utilisez votre mot de passe.
- « Nom d'utilisateur ou mot de passe invalide » : le serveur a répondu, seul le compte est faux.
