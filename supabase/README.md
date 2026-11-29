# Supabase setup for Compás

This backend receives PDF proposals, stores them in a private bucket, exposes only approved scores, and calculates the two-approved-score access requirement on the server.

## Create the project

1. Create a Supabase project on the Free plan.
2. The Compás test project uses `https://jrcnvqfbpommfebgchaq.supabase.co`; `supabase/config.js` contains its public URL and publishable key. These values are designed to be public in a browser app; never add a service-role key.
4. In **SQL Editor**, run `migrations/202611290001_compas_backend.sql`.
5. In **Authentication → URL Configuration**, set the Site URL and allowed redirect URL to `https://juanjosevifer.github.io/compas-partituras/` (already configured in the test project).
6. Deploy the updated site. Create an account in Compás, verify its email if requested, and sign in.

## Review proposals

Open **Table Editor → score_submissions** in Supabase Studio. Review each pending row and its PDF in **Storage → score-submissions**. Verify that it is a genuine score and that the named edition and license allow redistribution in Spain. Set `status` to `approved` or `rejected`, add a `review_note`, and set `reviewed_at` and `reviewed_by` when reviewing. A user's access count increases only when a row is approved. Browser clients have no update/delete permission for submissions and cannot approve their own uploads.

## Security notes

- Keep the storage bucket private. The browser receives only the publishable/anon key.
- Never put a Supabase service-role key, a MEGA password, or any account secret in this repository or in browser JavaScript.
- PDF type/size checks in the browser are for usability; manual review is still required to confirm score content and redistribution rights.
- The SQL function `my_contribution_status()` counts approved records using the signed-in user's ID. Do not replace it with a client-side counter.
- Free projects have 1 GB file storage and may pause after a week of very low database activity; see Supabase's current limits before relying on the free tier for a public launch.
