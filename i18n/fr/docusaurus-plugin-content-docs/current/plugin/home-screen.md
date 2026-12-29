---
title: Composer l'écran d'accueil
description: Choisir les rangées de l'accueil de l'application pour tous les utilisateurs de votre serveur, les ordonner, et ajouter une rangée de médiathèques ou de suggestions.
---

L'onglet **Home** du plugin décide des rangées que les gens voient en ouvrant l'application, et de leur ordre. Tant que vous n'y mettez rien, l'application affiche [son propre écran d'accueil](../app/home-and-libraries.md).

Vos rangées remplacent celles de l'application. Si vous voulez garder **Continuer à regarder** et **À suivre**, mettez-les dans votre liste.

## Partir d'un exemple

1. Ouvrez le tableau de bord de Jellyfin, puis **Streamyfin**, puis **Home**.
2. Sous **Start from an example**, choisissez-en un, puis **Load it**.
3. Changez ce que vous voulez. **How the app draws it** montre le résultat.
4. Choisissez **Save changes**. Rien n'arrive dans l'application avant.

![Les rangées de l'exemple Libraries first, avec How the app draws it à droite](/img/shots/plugin/home-screen-1.webp)

| Exemple | Ses rangées |
| --- | --- |
| **Watching, then new** | Ce que les gens ont commencé, les prochains épisodes, les derniers films, les derniers épisodes |
| **Libraries first** | Les médiathèques, ce que les gens ont commencé, les derniers films, les derniers épisodes |
| **A movie night** | Les films pas encore vus, des suggestions, les favoris |

## Ajouter une rangée

Choisissez ce qui la remplit, puis **Add a section** :

| Sorte | Ce qu'elle montre |
| --- | --- |
| **Items you choose** | Des films, des séries ou des épisodes, avec le type, les filtres et l'ordre que vous voulez |
| **Next up** | Le prochain épisode de chaque série que quelqu'un regarde |
| **Recently added** | Ce qui est arrivé en dernier |
| **Upcoming episodes** | Les épisodes bientôt diffusés. L'application la lit à partir de la version 0.56.0. |
| **An endpoint** | Ce que répond une adresse du serveur. Voir [les deux rangées toutes prêtes](#two-ready-made-rows). |

Donnez-lui ensuite un titre, et choisissez **Shape of the cards** : **Posters (portrait)** pour des affiches, ou **Wide (16:9)** pour des images larges.

Pour déplacer une rangée, faites-la glisser par sa poignée ou utilisez ses flèches. La croix la retire.

## Deux rangées toutes prêtes {#two-ready-made-rows}

Le plugin a deux rangées que Jellyfin n'a pas. Ajoutez **An endpoint**, puis tapez l'adresse dans **Endpoint** :

- `/streamyfin/v1/my-media` montre les médiathèques que la personne peut ouvrir.
- `/streamyfin/v1/for-you` suggère des films et des séries proches de ce que la personne a regardé récemment. Si vous avez [Streamystats](./integrations.md#streamystats), prenez plutôt ses suggestions : elles tiennent compte de tout ce que la personne a regardé.

« For you » part des 12 derniers titres regardés. Pour changer ce nombre, enregistrez la rangée, puis ouvrez [**Yaml Editor**](/plugin/yaml-reference.mdx). Trouvez la rangée sous `home`, puis `sections`, et ajoutez-y `query` et `seeds`. Laissez les autres rangées comme elles sont. La rangée ressemble alors à ceci :

```yaml
- title: For you
  orientation: vertical
  custom:
    endpoint: /streamyfin/v1/for-you
    query:
      seeds: "25"
```

## Ce que chacun voit

Tout le monde reçoit les mêmes rangées, remplies pour son propre compte.

Si vous choisissez une médiathèque dans **Library**, la rangée ne montre que ce qui en vient, et ceux qui ne peuvent pas l'ouvrir ne voient pas la rangée. **Next up** et **Recently added** suivent ce choix à partir de la version 0.56.0 de l'application, même si le plugin dit le contraire. Une application plus ancienne montre ce qui vient de toutes les médiathèques.

Personne ne peut changer vos rangées dans l'application. Trois choses peuvent encore les entourer :

- le grand bandeau du haut. Pour le retirer, désactivez **Show the hero carousel** dans **Application**.
- les épisodes bientôt diffusés, après vos rangées, pour ceux qui ont activé **Épisodes à venir sur l'accueil** dans l'application.
- les rangées de Streamystats, tout en bas, quand elles sont activées.

Un groupe ou une personne peut avoir son propre écran d'accueil, mais le tableau de bord ne sait pas encore le composer.

## Quand il arrive dans l'application

Au prochain démarrage de l'application, ou quand elle revient à l'écran. Pour le voir tout de suite, tirez l'**Accueil** vers le bas sur un téléphone ou une tablette.

## Revenir à l'accueil de l'application

Retirez toutes les rangées, puis choisissez **Save changes**.
