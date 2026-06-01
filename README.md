# Admin Blog

A simple news/blog site with a public home page and an admin area for managing content.

## Features

- Public home page listing news items, sorted by last updated (newest first)
- Admin login via Google OAuth
- Only `john.lfc.doody@gmail.com` can sign in (configurable via `ADMIN_EMAIL`)
- Add and delete news items from the admin panel

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `AUTH_SECRET` | Random secret — generate with `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` | From Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | From Google Cloud Console |
| `ADMIN_EMAIL` | Email allowed to sign in |
| `TURSO_DATABASE_URL` | `file:data/blog.db` for local dev |
| `TURSO_AUTH_TOKEN` | Leave empty for local dev |

### 3. Google OAuth setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project (or use an existing one)
3. Create **OAuth 2.0 Client ID** credentials (Web application)
4. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
5. Copy the Client ID and Client Secret into `.env.local`

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site, or [http://localhost:3000/admin](http://localhost:3000/admin) to manage content.

## Deploy to Vercel

The app uses [Turso](https://turso.tech) for cloud SQLite storage (required because Vercel has no persistent local disk).

### 1. Create a Turso database

```bash
# Install the Turso CLI: https://docs.turso.tech/cli
turso auth login
turso db create admin-blog
turso db show admin-blog --url
turso db tokens create admin-blog
```

Save the database URL and auth token.

### 2. Connect the repo to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import the GitHub repo `krypton-john/admin-blog`
3. Add these environment variables:

| Variable | Value |
|---|---|
| `AUTH_SECRET` | Output of `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` | Your Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Your Google OAuth client secret |
| `ADMIN_EMAIL` | `john.lfc.doody@gmail.com` |
| `TURSO_DATABASE_URL` | From `turso db show admin-blog --url` |
| `TURSO_AUTH_TOKEN` | From `turso db tokens create admin-blog` |

4. Deploy

### 3. Update Google OAuth for production

After Vercel gives you a URL (e.g. `https://admin-blog.vercel.app`), add this redirect URI in Google Cloud Console:

```
https://YOUR_VERCEL_URL/api/auth/callback/google
```

### 4. Verify

- Visit your Vercel URL — home page should load
- Go to `/admin` and sign in with your Google account
- Add a news item and confirm it appears on the home page
