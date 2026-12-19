# Turn on private accounts

The GitHub Pages site is static, so it needs a hosted auth and database service. The app is prepared for Supabase Auth and Postgres with Row Level Security. Each practice row is owned by its account, and the database applies the ownership check to reads, inserts, edits, and deletes.

## Supabase setup

1. Create a Supabase project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. Open **SQL Editor**, paste the contents of [`supabase/schema.sql`](supabase/schema.sql), and run it.
3. In **Project Settings → API Keys**, copy the **Project URL** and **publishable key**. Put them in `public/supabase-config.js`:

   ```js
   window.WRITEWELL_SUPABASE_URL = 'https://your-project.supabase.co';
   window.WRITEWELL_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_...';
   ```

   The publishable key is intended for browser code. Never put a Supabase secret or service-role key in this file or the GitHub repository. Row Level Security is what protects account data.

4. In **Authentication → URL Configuration**, set the Site URL to `https://imranhossainit.github.io/ielts-writing-practice-studio/` and allow that URL as a redirect URL. Add the `/public/` version too if you still use the older address.
5. Commit and push the config file and app changes. A sign-in and create-account screen will appear on GitHub Pages.

Email confirmation may be enabled in Supabase Auth. If it is, a new user must confirm their email before signing in.

## Storage and existing drafts

New account posts are stored in Supabase and can only be read or changed by the signed-in owner. If the first account signs in while its Supabase table is empty, the app automatically imports old GitHub Pages demo posts from that browser's local storage. Posts in the local Node app's `data/posts.json` are not uploaded automatically.

The local Node version continues to use `data/posts.json`; the GitHub Pages account version uses Supabase.
