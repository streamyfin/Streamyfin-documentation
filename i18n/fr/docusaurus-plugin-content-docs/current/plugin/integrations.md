---
title: Brancher Seerr, Streamystats et Marlin
description: Donner une seule fois à l'application les adresses de Seerr, de Streamystats et de Marlin, les tester, et savoir qui reçoit la clé de Seerr.
---

Ces trois services sont des projets séparés, que vous installez vous-même. Une fois leur adresse donnée au plugin, personne n'a à la taper dans l'application.

## Donner une adresse

1. Ouvrez le tableau de bord de Jellyfin, puis **Streamyfin**, puis **Application**.
2. Dans **Plugins**, trouvez le service et entrez son adresse.
3. Choisissez **Test**. Le serveur essaie l'adresse et dit ce qui a répondu.
4. Choisissez **Suggested** ou **Locked**. Ils veulent dire la même chose que [pour les autres réglages](./app-settings.md).
5. Choisissez **Save changes**.

L'essai part du serveur, mais l'application appelle le service depuis le téléphone. Entrez une adresse qui marche aussi de l'extérieur si les gens utilisent l'application hors de chez vous, pas `localhost`.

## Seerr

Avec [Seerr](https://github.com/seerr-team/seerr), les gens [demandent des films et des séries](../app/seerr.md) dans l'application. Remplissez **Seerr server URL**. Dans Seerr, la connexion avec les comptes Jellyfin doit être activée.

C'est la seule façon d'avoir Seerr sur une TV : les applications TV n'ont pas de champ pour son adresse.

L'application connecte les gens toute seule. Pour les laisser le faire, désactivez **Sign in to Seerr automatically**.

### La clé API de Seerr {#the-api-key-of-seerr}

Vous pouvez laisser **Seerr API key** vide. Cette clé donne le contrôle complet de Seerr.

Depuis la version 0.70, le plugin ne l'envoie qu'aux administrateurs. Elle les connecte à Seerr sans mot de passe, et ne change rien pour les autres. Le texte à côté du champ dit que tous les utilisateurs peuvent lire la clé : c'était vrai avant la 0.70.

Si vous l'aviez remplie avec une version plus ancienne, les appareils de vos utilisateurs l'ont peut-être gardée. Créez une nouvelle clé dans Seerr, sous **Paramètres**, puis **Général**. Entrez-la ensuite dans **Seerr API key**, ou videz ce champ.

Pour envoyer les messages de Seerr à l'application, voir [Envoyer vos propres notifications](./send-notifications.md#seerr).

## Streamystats

[Streamystats](https://github.com/fredrikburmester/streamystats) suggère des films et des séries d'après ce que chacun a regardé. Remplissez **Streamystats server URL**, puis activez ce que vous voulez sur l'**Accueil** :

- **Streamystats movie recommendations**, pour les films
- **Streamystats series recommendations**, pour les séries
- **Streamystats promoted watchlists**, pour les listes mises en avant

L'adresse ajoute aussi l'onglet des listes de suivi à l'application. Pour le retirer, activez **Hide watchlists tab**.

## Marlin

[Marlin](https://github.com/fredrikburmester/marlin-search) est un moteur de recherche pour votre médiathèque. Remplissez **Marlin server URL**, puis choisissez-le dans **Default search engine**.

Une adresse seule ne change pas la recherche. Dans l'autre sens, si vous choisissez Marlin ou Streamystats sans donner son adresse, l'application utilise la recherche de Jellyfin.
