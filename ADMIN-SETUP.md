# Admin Panel

The admin panel lives at **`/admin`** on the website (sign in at
**`/admin/login`**). It is working now — no setup is required to use it.

From the panel you can:

- **Posts** — create, edit and delete articles, set each one Published or
  Draft, mark a post Featured (the big homepage story), set its category,
  hero image, author, SEO title/description, score and verdict.
- **Site Settings** — change the site name, tagline and the description
  search engines show. The new wording appears across the public site
  within about a minute.

Changes show up on the public site within about a minute — no redeploy
needed for new or edited posts.

## The password

The panel is guarded by a single password.

- **Current default password: `stackloria-admin`**
- To use your own password, add an environment variable in Vercel:
  1. Go to [vercel.com](https://vercel.com), open this site's project.
  2. Open **Settings → Environment Variables**.
  3. Add: Name `ADMIN_PASSWORD`, Value = your new password,
     Environment = Production.
  4. Redeploy once (Deployments tab → newest deployment → ⋯ → Redeploy)
     so the new password takes effect.
- Changing the password signs out every open admin session.
- Until `ADMIN_PASSWORD` is set, the panel shows a reminder that the
  default password is in use.

## Where the data is kept

The panel follows the same storage pattern as the owner's other sites:

1. **Supabase (optional, for permanent shared storage).** When the
   Supabase environment variables are set — `NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY` and the server-only
   `SUPABASE_SERVICE_ROLE_KEY` — settings and panel-saved posts are
   stored in the `site_settings` table (one JSON document, key
   `stackloria.admin`; the table is defined in `supabase/schema.sql`).
2. **Local file (the fallback, active today).** Without Supabase, the
   panel stores the same document in `data/admin.json` on the server,
   so the panel works immediately. On serverless hosting this file is
   per-instance, which is why connecting Supabase is the recommended
   upgrade for permanent storage.
3. **Built-in defaults.** If neither store has anything yet, the site
   runs on the markdown articles in `content/posts/` and the default
   name/tagline/description in the code — exactly as it did before the
   panel existed. The first time you save a post in the panel, the
   current articles are carried into the panel's store automatically,
   so nothing is lost.

## Optional: connect Supabase later

1. Create a free project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, paste and run `supabase/schema.sql` from this
   project folder (it creates the `posts` and `site_settings` tables).
3. In **Project Settings → API**, copy the Project URL and the anon key,
   and the service-role key.
4. In Vercel → Settings → Environment Variables, add
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and
   `SUPABASE_SERVICE_ROLE_KEY` (Production), then redeploy.

Good to know:

- A post with **Published** switched off is a draft: only you can see
  it, in the admin list.
- Marking a post **Featured** puts it in the big homepage hero slot.
- The **"Most-read" row position** (1–4) controls the tall cards under
  the hero on the homepage.
- There is no public sign-up for the panel — the password is the only
  way in, so keep it private.
