# Email Client

An Electron desktop email client built with React, TypeScript and Vite. The renderer uses a preload bridge to communicate with the Electron main process for mail operations.

## Features

- Browse inbox, sent, draft, spam and trash folders
- Compose messages and work with attachments
- Connect to IMAP and SMTP accounts
- Switch between light and dark themes
- View the calendar interface

## Getting started

You will need Node.js and npm. Run commands from the repository root.

```sh
npm ci
npm run lint
```

The repository includes the local `m3r-lib.tgz` dependency used by npm. Keep it alongside `package.json` during installation.

## Run locally

```sh
npm run dev:electron
```

This command starts Vite on port 5173 and launches Electron. The mail API requires the Electron preload bridge. Running `npm run dev` alone starts only the renderer.

If Electron cannot find `dist-electron/main.js`, compile the Electron TypeScript first.

```sh
npx tsc -p tsconfig.electron.json
```

## Mail configuration

Copy `.env.example` to `.env` and configure the IMAP and SMTP settings for your provider. The example lists Gmail and Outlook settings. Use provider-supported app passwords or authentication mechanisms where required.

Keep credentials out of Git. Avoid putting secrets in variables prefixed with `VITE_`, since Vite can expose those variables to renderer code. The current configuration also accepts unprefixed mail credential names such as `GMAIL_IMAP_USER` and `GMAIL_IMAP_PASS`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite renderer |
| `npm run dev:electron` | Start the desktop development session |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check, build the renderer and package with electron-builder |
| `npm run preview` | Preview the built renderer |

## Project layout

- `src/` contains the React interface, state and typed API wrapper.
- `electron/` contains the main process, preload scripts, IPC handlers and mail services.
- `scripts/` contains build utilities.
- `TECHNICAL_REFERENCE.md` and `INBOX_MESSAGES_API_STRUCTURE.md` provide additional implementation details.

## Contributing

Run the linter before submitting changes. For mail-related changes, test with a dedicated test account and avoid committing messages, credentials or attachments.
