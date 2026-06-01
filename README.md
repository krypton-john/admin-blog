# Admin Blog

A simple news/blog site with a public home page and an admin area for managing content.

## Features

- Public home page listing news items, sorted by last updated (newest first)
- Admin login via Google OAuth
- Only `john.lfc.doody@gmail.com` can sign in (configurable via `ADMIN_EMAIL`)
- Add and delete news items from the admin panel

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example env file and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `AUTH_SECRET` | Random secret — generate with `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` | From Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | From Google Cloud Console |
| `ADMIN_EMAIL` | Email allowed to sign in (defaults to john.lfc.doody@gmail.com) |

### 3. Google OAuth setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project (or use an existing one)
3. Enable the **Google+ API** / **Google Identity** APIs
4. Create **OAuth 2.0 Client ID** credentials (Web application)
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy the Client ID and Client Secret into `.env.local`

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site, or [http://localhost:3000/admin](http://localhost:3000/admin) to manage content.

## Production

For production, add your live domain to the Google OAuth redirect URIs (e.g. `https://yourdomain.com/api/auth/callback/google`) and set the same values in your hosting provider's environment variables.
