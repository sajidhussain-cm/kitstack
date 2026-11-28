# Admin Panel Setup

The admin panel lives at **`/admin`** on the website. It lets you add, edit
and delete blog posts from any browser — no code, no files to touch.

Until the one-time setup below is done, the website keeps running on its
local post files exactly as it does now. Nothing breaks either way.

You need two things, both free:

- A **Supabase** account — this is the database where posts will live.
- The two connection keys from that Supabase project, added to **Vercel**.

Time needed: about 10 minutes, once.

---

## Step 1 — Create the Supabase project

1. Go to [supabase.com](https://supabase.com) and sign up / sign in.
2. Click **New project**.
3. Give it any name (for example `kitstack`), set a database password
   (save it in your password manager — you will not need it day to day),
   pick the region closest to your readers, and click **Create new project**.
4. Wait a minute or two while it is set up.

## Step 2 — Create the posts table and load the current articles

1. In the Supabase project, open **SQL Editor** in the left sidebar.
2. Click **New query**.
3. Open the file **`supabase/schema.sql`** from this project folder, copy
   the whole file, and paste it into the query box.
4. Click **Run**. You should see "Success. No rows returned".
5. To check it worked: open **Table Editor → posts**. The site's current
   10 articles should be listed there.

## Step 3 — Create your admin login

1. In Supabase, open **Authentication** in the left sidebar, then **Users**.
2. Click **Add user → Create new user**.
3. Enter **your email** and a **strong password**, and tick
   **Auto Confirm User** if that option appears.
4. Click **Create user**.

This email and password are what you will use on the website's
`/admin/login` page. There is no public sign-up — only users you create
here can ever sign in.

## Step 4 — Copy the two connection keys

1. In Supabase, open **Project Settings** (the gear icon) → **API**.
2. You will see **Project URL** and, under Project API keys, the
   **anon / public** key. You need both in the next step.
   (Ignore the `service_role` key — the website never uses it, and it
   should stay private.)

## Step 5 — Add the keys to Vercel

1. Go to [vercel.com](https://vercel.com), open this site's project.
2. Open **Settings → Environment Variables**.
3. Add the first variable:
   - Name: `NEXT_PUBLIC_SUPABASE_URL`
   - Value: paste the **Project URL** from Step 4.
4. Add the second variable:
   - Name: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Value: paste the **anon / public** key from Step 4.
5. Leave the environment set to **Production** (the default) for both.

## Step 6 — Redeploy the site

Environment variables only take effect on a new deployment:

1. In Vercel, open the **Deployments** tab.
2. On the newest deployment, click the **⋯** menu → **Redeploy**.
3. Wait for it to finish (about a minute).

## Step 7 — Sign in and write

1. Visit **`https://<your-site>/admin/login`**.
2. Sign in with the email and password from Step 3.
3. You will see every post, published and draft. **Edit** opens a post,
   **Delete** removes it, and **+ New post** starts a fresh one.

Good to know:

- Changes show up on the public site within about a minute — no redeploy
  needed for new or edited posts.
- A post with **Published** switched off is a draft: only you can see it,
  in the admin list.
- Marking a post **Featured** puts it in the big homepage hero slot.
- The **"Most-read" row position** (1–4) controls the tall cards under the
  hero on the homepage.
- If the keys are ever removed from Vercel, the site falls back to the
  local post files in `content/posts/` and keeps working — the admin
  panel simply switches off until the keys are back.
