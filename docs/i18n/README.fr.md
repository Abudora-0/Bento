<div align="center">

<img src="../logo.svg" alt="Bento" width="260">

# Bento

Une planche contact pour tout ce que vous enregistrez.

[English](../../README.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · Français · [العربية](README.ar.md)

</div>

> Ceci est une traduction abrégée. Le [README en anglais](../../README.md) contient tous les détails.

## Présentation

Bento est un gestionnaire de favoris auto-hébergé en deux parties : une extension de navigateur qui capture l'onglet affiché et un site qui présente vos captures sous forme de planche contact.

Chaque page enregistrée devient une vue numérotée, avec le haut de la page (son titre principal) et, en dessous, le titre, le dossier et la date. Chaque compte a sa propre planche, invisible pour les autres.

![La planche Bento : des pages enregistrées en vues numérotées](../sheet.png)

## Essayer

Une version en ligne est disponible sur **[bentto.vercel.app](https://bentto.vercel.app)**. L'inscription demande ce code d'invitation :

```
f1c0485e0e3a
```

## Installer l'extension

Téléchargez le dernier zip depuis [Releases](https://github.com/Abudora-0/Bento/releases/latest), puis :

1. Décompressez-le.
2. Ouvrez `chrome://extensions` ou `edge://extensions`.
3. Activez le **mode développeur**, choisissez **Charger l'extension non empaquetée** et sélectionnez le dossier.
4. Ouvrez la fenêtre de l'extension et collez l'adresse de votre site et votre jeton. Le jeton se trouve dans **Settings** sur le site.

Fonctionne avec Chrome, Edge, Brave, Arc, Vivaldi et Opera. Pas encore de version Firefox.

## Fonctionnalités

- Enregistre en un clic le titre, l'adresse, l'icône et une image du haut de la page
- Capture rapide avec `Ctrl+Shift+S`, sans ouvrir la fenêtre
- Ajout manuel de liens ou import des favoris du navigateur
- Réorganisation par glisser-déposer, avec quatre dispositions
- Dossiers, étiquettes, étoiles et recherche
- Connexion par e-mail ou nom d'utilisateur, et verrouillage automatique

## Raccourcis clavier

| Touche | Action |
| --- | --- |
| `/` | Rechercher |
| `Ctrl+K` | Palette de commandes |
| `Arrows` | Se déplacer entre les vues |
| `Space` | Agrandir une vue |
| `Enter` | Ouvrir la page |
| `s` | Ajouter ou retirer l'étoile |
| `x` | Sélectionner la vue |

## Héberger votre Bento

Il faut Node 22.18 ou plus récent et un compte [Turso](https://turso.tech) gratuit.

```bash
cd website
npm install
cp .env.example .env.local
# .env.local
npm run db:push
npm run dev
```

Remplissez `.env.local` :

| | |
| --- | --- |
| `BENTO_SECRET` | Clé qui signe les cookies de session. `openssl rand -hex 32` |
| `TURSO_DATABASE_URL` | Adresse de votre base Turso |
| `TURSO_AUTH_TOKEN` | Jeton de la base |
| `BENTO_INVITE_CODE` | Facultatif. S'il est défini, l'inscription le demande |

Sur Vercel, réglez **Root Directory** sur `website`, connectez un stockage **Blob** (les images y sont enregistrées) et ajoutez les variables ci-dessus.

## Confidentialité

- Bento n'a pas de serveur central. L'extension ne communique qu'avec l'adresse que vous indiquez.
- Le titre, l'adresse, l'icône et l'image de la page ne sont lus que lorsque vous ouvrez la fenêtre ou utilisez le raccourci. Depuis la fenêtre, rien n'est envoyé avant que vous appuyiez sur Capture.
- Autorisations : `activeTab`, `scripting`, `tabs` et `storage`. Aucune autorisation d'accès aux sites.
- Si vous utilisez le Bento d'une autre personne, elle peut lire la base de données.

## Licence

© 2026 Muhammad Abdullah. Tous droits réservés. Vous pouvez lire le code et l'exécuter pour votre usage personnel. Le publier ou le vendre demande une autorisation écrite. Voir [LICENSE](../../LICENSE).
