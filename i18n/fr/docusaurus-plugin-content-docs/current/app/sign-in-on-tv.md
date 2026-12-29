---
title: Se connecter sur une TV
description: Se connecter sur Apple TV ou Android TV en approuvant un code sur son téléphone, sans saisir de mot de passe à la télécommande.
---

Vous saisissez l'adresse de votre serveur une fois, à la télécommande. Ensuite, votre téléphone fait le reste : la TV affiche un code, vous l'approuvez, et aucun mot de passe n'est saisi ni envoyé à la TV.

Il vous faut un appareil déjà connecté au même serveur. Le plus simple est Streamyfin sur votre téléphone. Le téléphone et la TV n'ont pas besoin d'être sur le même réseau.

## Afficher le code sur la TV

1. Ouvrez Streamyfin sur la TV et choisissez **Ajouter un serveur**.
2. Saisissez l'adresse de votre serveur, par exemple `https://jellyfin.example.com`, et choisissez **Connexion**. Les applications pour TV ne cherchent pas les serveurs locaux.
3. Pour garder le compte sur cette TV, activez **Enregistrer ce compte**.
4. Choisissez **Connexion rapide**. Si vous enregistrez le compte, la TV demande d'abord comment le protéger.

![La TV affiche un QR code avec un code à six chiffres en dessous](/img/shots/app/sign-in-on-tv-1.webp)

Le code est valable dix minutes. Ensuite, choisissez **Obtenir un nouveau code**.

## L'approuver sur votre téléphone

Avec Streamyfin sur votre téléphone :

1. Ouvrez l'onglet **Plus**, puis **Réglages**, appuyez sur votre nom en haut, puis sur **Associer à la TV**.
2. Scannez le QR code. Si vous préférez ne pas utiliser l'appareil photo, appuyez sur **Saisir le code manuellement** et tapez les six chiffres.
3. Vérifiez le nom du compte : la TV se connecte avec ce compte, celui de votre téléphone.
4. Appuyez sur **Autoriser**.

La TV ouvre votre accueil un instant plus tard.

Sans Streamyfin sur votre téléphone :

- Saisissez les six chiffres dans la page Quick Connect de n'importe quelle application ou page web Jellyfin où vous êtes connecté.
- Si l'adresse de votre serveur commence par `https://`, vous pouvez aussi scanner le QR code avec l'appareil photo du téléphone. Il ouvre la page Quick Connect de votre serveur, avec le code déjà rempli.

## Utiliser plusieurs comptes sur la TV {#use-several-accounts-on-the-tv}

Les comptes enregistrés s'affichent quand vous ouvrez l'application sans être connecté. Une fois connecté, ouvrez **Réglages**, choisissez **Compte**, la première ligne, puis **Changer d'utilisateur**. Cette ligne marche dès qu'un autre compte du même serveur est enregistré sur la TV.

## Quand ça ne marche pas {#when-it-does-not-work}

- « Ce code n'est pas en attente sur » suivi de votre serveur : le code a expiré, ou votre téléphone est connecté à un autre serveur que la TV. Dans le second cas, connectez-vous d'abord au serveur de la TV sur votre téléphone. Demandez ensuite un nouveau code sur la TV.
- « Ce téléviseur se connecte à un autre serveur » : connectez-vous à ce serveur sur votre téléphone, puis scannez à nouveau.
- « La connexion rapide est désactivée » : la personne qui gère le serveur peut l'activer dans le tableau de bord de Jellyfin. En attendant, connectez-vous sur la TV avec votre nom d'utilisateur et votre mot de passe.
- « Ce téléviseur utilise une ancienne version de Streamyfin » : mettez l'application à jour sur la TV.
