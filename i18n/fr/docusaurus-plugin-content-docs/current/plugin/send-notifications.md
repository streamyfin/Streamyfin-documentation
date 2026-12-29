---
title: Envoyer vos propres notifications
description: Envoyer un message à l'application Streamyfin depuis un script, depuis Seerr ou depuis un autre service, à tous ou à une seule personne.
---

Un script ou un autre service peut envoyer un message aux téléphones et aux tablettes qui utilisent Streamyfin sur votre serveur.

## Avant de commencer

Créez une clé API : ouvrez le tableau de bord de Jellyfin, puis **Clés API**, et ajoutez-en une. Donnez une clé à chaque service, pour pouvoir en retirer une sans couper les autres.

Cette clé donne le contrôle complet de votre serveur Jellyfin. Ne la partagez pas, et utilisez une adresse en `https` : en `http`, quiconque peut observer le réseau peut lire la clé, chez vous aussi.

## Envoyer un message {#send-a-message}

```bash
curl -X POST "https://jellyfin.example.com/Streamyfin/v1/notifications" \
  -H 'Authorization: MediaBrowser Token="YOUR_API_KEY"' \
  -H "Content-Type: application/json" \
  -d '[{"title": "Maintenance", "body": "The server restarts at 10 pm."}]'
```

Les crochets comptent : vous envoyez une liste, même pour un seul message.

| Champ | Ce qu'il fait |
| --- | --- |
| `body` | Le texte. Obligatoire. |
| `title` | Le titre |
| `subtitle` | Une deuxième ligne de titre, sur iPhone et iPad seulement |
| `username` | N'envoie qu'à cet utilisateur de Jellyfin. Écrivez le nom exactement, avec ses majuscules. |
| `userId` | Pareil, avec l'identifiant de l'utilisateur |
| `isAdmin` | Avec `true`, envoie aux administrateurs |
| `image` | L'adresse `http` ou `https` d'une image, affichée sur Android. Le téléphone doit pouvoir l'ouvrir sans se connecter. |

Sans `username`, `userId` ni `isAdmin`, tout le monde reçoit le message. Avec une personne et `isAdmin`, la personne et les administrateurs le reçoivent.

Personne ne peut désactiver ces messages dans l'application, et une pause ne les arrête pas. Envoyez-en peu.

## Ce que répond le serveur {#what-the-server-answers}

| Code | Ce qu'il veut dire |
| --- | --- |
| 200 | Le message est parti |
| 202 | Personne à qui l'envoyer : aucun appareil, un nom qui n'existe pas, ou pas de `body` |
| 401 ou 403 | La clé manque, est fausse, ou vient d'un compte qui n'est pas administrateur |
| 502 | Expo, le service qui distribue les messages, ne l'a pas pris. Le journal du serveur dit pourquoi. |

## Seerr

Le plugin comprend les messages de Seerr et envoie chacun à la bonne personne.

1. Dans Seerr, ouvrez **Paramètres**, puis **Notifications**, puis **Webhook**, et cochez **Activer l'agent**.
2. Dans **URL du webhook**, entrez `https://jellyfin.example.com/Streamyfin/v1/notifications/seerr`.
3. Dans **En-tête d'autorisation**, entrez `MediaBrowser Token="YOUR_API_KEY"`.
4. Laissez **Données utiles JSON** tel quel.
5. Choisissez les types du tableau ci-dessous, et enregistrez.

| Dans Seerr | Qui le reçoit |
| --- | --- |
| **Demande en attente de validation**, **Demande validée automatiquement**, **Échec d'ajout de la demande** | Les administrateurs |
| **Demande validée**, **Demande refusée**, **Demande disponible** | La personne qui a fait la demande |

La personne doit se connecter à Seerr avec son compte Jellyfin. Un compte qui n'existe que dans Seerr ne reçoit rien.

Les types qui parlent de problèmes ne passent pas par cette adresse. Seerr n'a qu'un seul webhook, il faut donc choisir. Pour recevoir les problèmes, mettez à la place l'adresse `https://jellyfin.example.com/Streamyfin/v1/notifications`, remplacez les **Données utiles JSON** par celles-ci, choisissez aussi les types qui parlent de problèmes, et enregistrez. Tous les messages vont alors aux administrateurs, et la personne qui a fait une demande n'est plus prévenue.

```json
[
  {
    "title": "{{event}}",
    "body": "{{subject}}: {{message}}",
    "isAdmin": true
  }
]
```

## Le plugin Webhook de Jellyfin

Pour un événement que [le plugin n'annonce pas](./notifications.md), le [plugin Webhook](https://github.com/jellyfin/jellyfin-plugin-webhook) de Jellyfin peut appeler la même adresse que [vos propres messages](#send-a-message). Ajoutez une destination générique, avec les deux mêmes en-têtes et un modèle qui écrit la liste.
