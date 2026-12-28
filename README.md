<div align="center">

<img src="docs/logo.svg" alt="Bento" width="300">

# Bento

A contact sheet for everything you save.

English · [اردو](docs/i18n/README.ur.md) · [हिन्दी](docs/i18n/README.hi.md) · [简体中文](docs/i18n/README.zh-CN.md) · [Español](docs/i18n/README.es.md) · [Français](docs/i18n/README.fr.md) · [العربية](docs/i18n/README.ar.md)

[![CI](https://github.com/Abudora-0/Bento/actions/workflows/ci.yml/badge.svg)](https://github.com/Abudora-0/Bento/actions/workflows/ci.yml)
[![License: all rights reserved](https://img.shields.io/badge/License-All_rights_reserved-c9a24a.svg)](LICENSE)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-0d0d0e.svg?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Turso](https://img.shields.io/badge/Turso-libSQL-4ff8d2.svg?logo=turso&logoColor=black)](https://turso.tech)
[![Plasmo MV3](https://img.shields.io/badge/Plasmo-MV3-cc352c.svg)](https://www.plasmo.com)
[![Tests](https://img.shields.io/badge/tests-passing-78965a.svg)](#testing)

</div>

---

## What it is

Bento is a self hosted bookmark manager in two pieces: a browser extension that captures the tab you are looking at, and a website that lays your captures out on a contact sheet. It stores everything in SQLite, and you can share one deployment with a few people, each with their own account.

A saved page is a photograph you took of the web, so Bento files it like one. Every capture becomes a numbered frame with sprocket holes, a date stamp, and a hand drawn grease pencil circle on the ones worth keeping.

Bookmarks, folders and tags belong to your account. Every database query is scoped to it, so two people on the same deployment never see each other's sheets.

![The Bento sheet: captured pages laid out as numbered frames on a contact sheet, with a folder rail, search, and tags](docs/sheet.png)

*The sheet. Each frame shows the top of the page, with its title, folder and date printed underneath.*

![The Bento landing page, from the hero down to the film tail footer](docs/landing.png)

*The front page of the live deployment.*

![The Bento lock screen: a bento lid split down the middle, sign in on the left, a contact sheet printed on the right](docs/lock.png)

*The lock screen. The two halves of the lid part when you get in.*

![The sheet in arrange mode, with a size control on every frame](docs/arrange.png)

*Arrange mode. Drag a frame anywhere or set its size, and the sheet stays that way.*

`website/scripts/capture-docs.mjs` takes these screenshots from the running app, so they can be retaken when the design changes.

## Try it

There is a live deployment at **[bentto.vercel.app](https://bentto.vercel.app)**. Signup asks for an invite code:

```
f1c0485e0e3a
```

The code is public on purpose. It keeps automated signups and drive-by traffic out of a database and a blob store that both run on free tiers, while anyone who wants to look can get in. Make an account, add a bookmark by hand, and the sheet is yours.

To run your own, follow [Setup](#setup). It takes about five minutes.

## Installing the extension

Get the latest zip from [Releases](https://github.com/Abudora-0/Bento/releases/latest), then:

1. Unzip it.
2. Open `chrome://extensions`, or `edge://extensions`.
3. Switch on **Developer mode**, choose **Load unpacked**, and pick the unzipped folder.
4. Open the popup and paste in your site's address and your extension token. The token is on the site under **Settings**.

Your browser will warn about developer mode every time it starts, because the extension was installed from outside a store.

There is no `.crx` download. Chrome only installs packaged extensions from its own web store, so a `.crx` here would seem to install and then silently fail. Loading the unpacked folder is the sideload that works.

The extension is plain Chromium MV3 and loads unchanged in Chrome, Edge, Brave, Arc, Vivaldi and Opera. There is no Firefox build yet.

## Features

### Capturing

- One click capture from the toolbar saves the title, URL, favicon and a screenshot of the top of the page. If you had scrolled down, the page jumps up for the shot and then returns to where you were. The popup closes once the frame is saved
- Quick capture on `Ctrl+Shift+S` works without the popup and flashes the toolbar badge to confirm
- Add by hand for pages the extension cannot reach. The server looks up the favicon, and you can attach a picture
- Import from your browser using the HTML export from Chrome, Brave, Edge, Firefox or Safari, folders included
- Saving the same page twice merges the two and combines their tags

### The sheet

- A bento grid of large and small frames. You can also set any frame to a wide or tall size
- Drag frames into your own arrangement. It is saved to your account, so it follows you to other browsers
- Four layouts: contact sheet, uniform, one large, and compact
- A loupe: press space to blow a frame up, then use the arrows to walk the roll
- A command palette on `Ctrl+K` (`Cmd+K` on macOS) to jump to a folder, a tag or an action
- Marking up from the keyboard: arrows to move, `x` to select, `s` to star, Enter to open
- Bulk actions to star, file or delete several frames at once
- Search across titles, addresses and notes. Press `/` to focus it
- Tags, folders and stars, all filterable, with the filter kept in the URL
- The tab title names what you are looking at, so several open sheets are easy to tell apart

### Accounts

- Separate sheets for each account
- Sign in with your username or your email, with a button to reveal the password
- A lock that closes when the browser does, after a spell of inactivity, or when you press it
- Rate limiting, so passwords cannot be guessed from a word list

## Design

The site and the extension share one look, a darkroom contact print.

| | |
| --- | --- |
| Ground | `#050506` gutter, `#0d0d0e` frames |
| Print | `#e9e5dc` cream, `#a9aaae` silver |
| Accent | `#cc352c` grease pencil red |
| Trim | `#c9a24a` gold, focus rings and the wordmark only |
| Type | Oswald for headings, IBM Plex Mono for everything else |

Every border is a one pixel inset hairline, with no drop shadows and no rounded corners. Depth comes from stepping a fixed ladder of alpha values, so hover and focus differ by one step and introduce no new colour.

Screenshots are shown as they were captured, with nothing laid over them. Each sits in a box close to 16:10 and is cropped from the top, which keeps the page's headline in view. The number, title, folder and date go in a caption strip underneath.

The grid packs densely, so a later small frame can fill the gap a taller one left. Dense packing is switched off once you arrange the sheet by hand, because the browser could otherwise put a frame somewhere other than where you dropped it.

Checkboxes, dropdowns and scrollbars are styled to match, since the browser defaults bring rounded corners and their own highlight colour. The dropdown on the site is a custom listbox, because `appearance: none` only restyles a `<select>` while it is closed.

The mark is three compartments with the largest circled in grease pencil, the same gesture as starring a bookmark. The wordmark is drawn as outlines, so the logo needs no font file and the extension can embed the same paths.

Frames develop in, the wordmark appears a letter at a time while its circle draws itself, the pencil draws when you star something, pages advance like film, and the lock screen lid parts down the middle. It is all plain CSS and it respects `prefers-reduced-motion`.

## Stack

| Piece | Built with |
| --- | --- |
| Website | Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4 |
| Data | SQLite, through Turso and libSQL |
| Extension | Plasmo, React, TypeScript, Manifest V3 |

The site's pages query the database directly from server components and server actions. The extension cannot, so it calls a few API routes.

Every query is a network round trip, so the sheet sends its four reads as one batch. From a laptop, that measured 149ms against 404ms one after another. Running the app near the database makes both much smaller.

## Security model

The site and the extension sign in by separate routes. Changing how the lock works does not affect the extension, and a leaked extension token cannot be used to sign in.

### Passwords

Passwords are hashed with PBKDF2-HMAC-SHA256 at 210,000 iterations with a per user salt. The stored string records its own parameters, so the cost can be raised later without locking out existing accounts. It is PBKDF2 and not argon2 because the hashing sticks to Web Crypto, which the Edge runtime provides and which offers no other password function. Verification compares the full length without short circuiting. A sign in for an account that does not exist still runs a hash, so response time does not reveal whether the name or the password was wrong. Passwords need at least ten characters and cannot be your username or email address.

### Rate limiting

Failed attempts are counted in the database, because a serverless instance shares no memory with the next one. Eight failures against one account, or twenty five from one address, within fifteen minutes will block further tries. The first limit stops a password list and the second stops one address trying a guess across many accounts. The check runs before the password is verified, so a refused attempt takes about 1ms instead of 140ms. A successful sign in clears that account's count and leaves the address's. New accounts are capped at five per address per hour.

The limit counts the account, not the text typed, so knowing both a username and an email does not give two allowances.

### Sessions and the lock

A correct sign in sets an HMAC signed session cookie, checked by middleware on every request. It is `HttpOnly`, `SameSite=Lax`, `Secure` over HTTPS, and by default has no expiry, so closing the browser drops it. A signed timestamp inside enforces the idle window, which each navigation pushes forward. Ticking **Stay signed in** gives the cookie a lifetime, and the idle window still applies.

It locks again when:

1. You close the browser, unless you asked to stay signed in
2. It sits idle for `BENTO_LOCK_MINUTES`, enforced by the server as well as the tab
3. You press **Lock**

### The extension token

The extension sends a per account bearer token, which each API route checks. The token is not your password. It is generated at signup, and regenerating it under Settings cuts off every browser holding the old one.

### Isolation

Every read and write in SQL carries `user_id`, and bookmarks are unique on `(user_id, url)`, so two people can both save the same page. A test suite tries to reach another account's rows through each entry point.

> What this does not protect: anyone holding `TURSO_AUTH_TOKEN` can read the whole database directly, across every account. Bento is meant for a small number of people who already trust whoever runs it. It is not multi tenant in the way a commercial product would be.

Signup is open by default. Setting `BENTO_INVITE_CODE` makes the form ask for that code.

## Setup

You need Node 22.18 or newer and a free Turso account. The tests run TypeScript directly through Node, which older versions cannot do.

### 1. The database

Create a database at [turso.tech](https://turso.tech) and generate a read and write token for it. Pick a region close to where the app will run, not close to you: your browser calls the site once per page, and the site calls the database several times.

### 2. The site

```bash
cd website
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | What it is |
| --- | --- |
| `BENTO_SECRET` | The key session cookies are signed with. Not a password, nobody types it. `openssl rand -hex 32` |
| `BENTO_LOCK_MINUTES` | Idle minutes before it locks itself. Defaults to 30 |
| `BENTO_INVITE_CODE` | Optional. If set, the signup form asks for it |
| `TURSO_DATABASE_URL` | From step 1 |
| `TURSO_AUTH_TOKEN` | From step 1 |

Changing `BENTO_SECRET` later signs everybody out, since their cookies were signed with it.

Create the tables. This is safe to run again at any time:

```bash
npm run db:push
```

Then:

```bash
npm run dev
```

It runs at http://localhost:3000 and opens on the front page. Choose **Create an account** on the lock screen, pick a username, and you land on your sheet.

Saving screenshots needs a blob store (see [Deploying](#deploying)). Without `BLOB_READ_WRITE_TOKEN`, bookmarks are saved without pictures.

### 3. The extension

You only need this to work on the extension. To use it, take the zip from [Releases](https://github.com/Abudora-0/Bento/releases/latest) and follow [Installing the extension](#installing-the-extension).

```bash
cd extension
npm install
npm run dev
```

Load `extension/build/chrome-mv3-dev` with **Load unpacked**. `npm run build` puts the production bundle in `chrome-mv3-prod`, and `npm run package` makes the zip that goes on a release.

## Using it

- Capture: click the Bento icon, pick a folder, add tags and a note, press Capture
- Quick capture: `Ctrl+Shift+S`, or `Cmd+Shift+S` on macOS. It files into the folder the popup is set to
- Add by hand: the Add button on the site. A typed address gets no screenshot, since that would mean rendering the page on the server
- Star: the grease pencil circle, on the site or in the popup
- Look closely: press space, or click a frame number, to open the loupe
- Filter: click a tag, pick a folder, or show marked frames only
- Arrange: switch the order to My arrangement, then drag frames or use the size button on each one. Dragging is only offered there, because any other order would sort your arrangement away
- Mark up a batch: shift click frames, or press `x` on each, then use the bar that appears
- Lock: the Lock button in the header, or `Ctrl+K` then Lock
- Pair another browser: copy the token from Settings. Regenerate cuts off old browsers

Chrome does not let extensions screenshot its own pages, the web store or local files. The popup says so on those pages.

### Keyboard

| Key | What it does |
| --- | --- |
| `/` | Focus the search field |
| `Ctrl+K` | Command palette: folders, tags and actions. `Cmd+K` on macOS |
| `Arrows` | Move the cursor across the sheet |
| `Home` / `End` | First and last frame on the page |
| `Space` | Loupe on the frame under the cursor, then arrows walk the roll |
| `Enter` | Open the page in a new tab |
| `s` | Star or unstar |
| `x` | Add the frame to the selection |
| `Ctrl` + `Arrows` | Move the frame under the cursor, on My arrangement |
| `Escape` | Clear the selection, or close the loupe or the palette |

Shortcuts are off while you are typing in a field and while the loupe or the palette is open.

## Testing

```bash
cd website
npm test
```

There are 259 tests, written with `node:test`, so there is no test framework to install. They cover password hashing, accounts and username rules, the rate limiter, session tokens and the lock middleware, URL normalisation, the SSRF guard, paging, query building, the mirrored types, merge and screenshot replacement rules, the layouts, saved arrangements, and every API route end to end. One suite only attempts cross account access and checks that each attempt is refused.

The database tests run against real in-memory libSQL, not a mock. They check behaviour that lives in the database, such as `json_each` finding a tag, the unique index merging a recapture, and a deleted folder leaving its bookmarks unfiled.

The React components, the sign in and sign up server actions and the extension have no automated tests. Those were checked by hand in a browser. The database layer under the bulk actions does have cross account tests.

## Scripts

### Website

```bash
npm run dev         # development server
npm run build       # production build
npm run start       # run the production build
npm run db:push     # apply the schema to whichever database is configured
npm run db:reset    # drop every table and start over, refuses if there are rows
npm test            # node:test
npm run typecheck   # tsc --noEmit
npm run lint
```

Two more scripts write files that are committed to the repository:

```bash
node scripts/capture-sheet.mjs
node --env-file-if-exists=.env.local scripts/capture-docs.mjs http://localhost:3100
```

The first captures the pictures printed on the landing page and the lock screen. The second takes the screenshots in this readme. It needs the database because two of them are behind the lock, and it signs its own session so no password has to go in a script.

It photographs the first account in whichever database is configured, so point it at a throwaway one unless you want your own bookmarks in the readme.

Both need a Chromium on the machine, found automatically or set with `EDGE_PATH`. Take the readme screenshots against a production build, or the dev server's badge will show in the corner.

### Extension

```bash
npm run dev         # development build with hot reload
npm run build       # production build
npm run package     # the zip that goes on a release
npm run icon        # regenerate assets/icon.png
npm run store-assets # regenerate the store listing artwork
npm run typecheck
```

`extension/STORE-LISTING.md` has the store listing copy, artwork sizes and permission explanations ready to paste.

The toolbar icon is generated by `scripts/make-icon.mjs`, which writes the PNG itself, so a change to the mark shows up as a readable diff.

### Migrations

`db:push` runs `CREATE IF NOT EXISTS`, so it can add a table but never change one. Adding a column to a database that has rows needs either `db:reset`, which throws the rows away, or a script. `website/scripts/migrate-add-username.mjs` is a worked example. It adds the column as nullable (SQLite cannot add a `NOT NULL` column to a populated table without a default, and a shared default would break the unique index), fills it in, then creates the index. It is safe to run twice.

`website/scripts/migrate-add-layout.mjs` adds the two columns that saved arrangements need. Run it once against a database that predates them:

```bash
cd website && node --env-file-if-exists=.env.local scripts/migrate-add-layout.mjs
```

## Deploying

It runs on Vercel's free tier. Nothing is written to disk, so there is no volume to attach.

1. Import the repository on Vercel and set **Root Directory** to `website`. This is a monorepo, and skipping the step fails in a confusing way.
2. Under Storage, create a **Blob** store and connect it to the project. Vercel sets `BLOB_READ_WRITE_TOKEN` for you.
3. Set `BENTO_SECRET`, `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` as environment variables. Add `BENTO_INVITE_CODE` if signup should not be open to anyone who finds the URL.
4. Under Settings, Functions, set the region to match your Turso database. The app queries the database far more often than your browser queries the app.
5. Run `npm run db:push` once against the production database, if you have not already.
6. Sign up on the deployed site, open Settings, and point the extension popup at the URL with the token shown there.

Fonts are self hosted from Fontsource, so the build does not fetch them over the network.

### Somewhere other than Vercel

Only Blob is specific to Vercel. Any host that runs Next.js will do, and moving storage to Cloudflare R2 or S3 means rewriting `lib/blob.ts`, which has one function to store a file and one to delete it.

## Privacy

Bento has no central server. Every deployment belongs to whoever set it up, and the extension only talks to the address you type into it.

The extension keeps your site address, your token and the last folder you picked in `chrome.storage.local`. It reads the current tab's title, URL and favicon and takes its screenshot when you open the popup or press the shortcut, never otherwise. From the popup, nothing about the page is sent until you press Capture. The shortcut sends it straight away. Either way it goes to your Bento and nowhere else.

Its permissions are `activeTab`, `scripting`, `tabs` and `storage`. `scripting` is used to scroll the page to the top for the screenshot and back again. It asks for no host permissions.

The site stores your email, username, a PBKDF2 hash of your password, and your bookmarks. For rate limiting it also records recent failed sign ins and signups against the address they came from. Screenshots go to the blob store the deployment is configured with. There is no analytics, and the only cookie is the session cookie the lock needs.

When you add a bookmark by hand, the server (not your browser) fetches the favicon from that site. The request is blocked from reaching private network addresses, see `lib/ssrf-guard.ts`.

The optional picture backfill works the same way. The server visits each bookmark that has no picture and reads the page's `og:image`. It stores the image's address, not the image, so your browser loads it from that site when you view your sheet, and that site can see the request.

If you use someone else's deployment, all of this applies to them, and they can read the database. Run your own if that matters to you.

## Licence

© 2026 Muhammad Abdullah. All rights reserved. You may read the code and run it for your own use. Publishing or selling it needs written permission. See [LICENSE](LICENSE).
