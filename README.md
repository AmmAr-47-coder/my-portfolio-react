# My Portfolio (React + Vite + Supabase)

Personal portfolio with an admin mode (edit profile photo, about text, projects, and read contact messages) backed by Supabase.

## Run locally

```bash
npm install
cp .env.example .env   # then fill in your values
npm run dev
```

| Variable | Meaning |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase **anon/public** key (never the service_role key) |
| `VITE_ADMIN_EMAIL` | The email of your admin user in Supabase Auth |

## Supabase setup (required, once)

1. **Authentication → Users → Add user**: create your admin user (email + a new strong password).
2. Open `supabase-setup.sql`, replace `YOUR_EMAIL@example.com` with that email, and run it in the **SQL Editor**.
   It enables Row Level Security, drops the old `password` table, and allows only the admin to write/read private data.
3. **Authentication → Providers → Email**: turn **off** "Allow new users to sign up".

Then click **Login** on the site and enter the admin password.

## Deploy to GitHub Pages

```bash
npm run deploy
```

## Scripts

`npm run dev` · `npm run build` · `npm run preview` · `npm run lint` · `npm run deploy`
