# Admin Access and Hosting Guide — Blaisetech Platform

## 1. How the admin page works (read this first)
There is **no separate admin website to host.** The admin dashboard is part of the same site, at the address `/admin`
(for example `https://blaisetechglobalresources.netlify.app/admin`). It only opens when you are **logged in with an account whose role is "admin"**.
Normal visitors never see it. After you log in as admin, an **"Admin Dashboard"** link appears in the top menu.

If you cannot get in, it is almost always one of these three things:
1. The live (Railway) database has **no admin account** — the seed script was never run there.
2. The website (Netlify) is **not pointing at your Railway backend**, so login fails.
3. The backend (Railway) **blocks the website** (CORS) because `FRONTEND_URL` is missing or wrong.

The steps below fix all three.

## 2. Step-by-step
### Step 1 — Put the new code online
Replace the files in your GitHub repository with the files from this zip (keep your `.env` secrets out of GitHub), commit and push.
Railway and Netlify rebuild automatically when GitHub changes.

### Step 2 — Backend settings on Railway
Open Railway → your **backend service** → **Variables**. Make sure these exist (the database ones you already have):

| Variable | Value |
|---|---|
| `JWT_SECRET` | a long random text |
| `FRONTEND_URL` | `https://blaisetechglobalresources.netlify.app` (no `/` at the end) |
| `ADMIN_EMAIL` | the email you will log in with, e.g. `blaisetechglobal@gmail.com` |
| `ADMIN_PASSWORD` | a strong password, at least 8 characters |

Save. Railway redeploys. Open the **Deploy Logs** and look for the line
`✅ Admin account created for …` (or `Admin account ready for …`). That means the admin exists.

### Step 3 — Point the website at the backend (Netlify)
Netlify → your site → **Site configuration → Environment variables → Add a variable**:

| Key | Value |
|---|---|
| `VITE_API_URL` | your Railway backend address, e.g. `https://your-backend.up.railway.app` (with or without `/api` — both work) |

Then **Deploys → Trigger deploy → Clear cache and deploy site**. (Variables starting with `VITE_` are only read when the site is built, so you must redeploy.)

Also confirm Netlify's build settings: base directory `frontend`, build command `npm run build`, publish directory `frontend/dist` (the included `netlify.toml` already holds these if your repo root is the `frontend` folder).

### Step 4 — Test the connection
1. Open `https://YOUR-BACKEND.up.railway.app/api/health` in the browser. You should see `{"status":"ok"}`.
   Nothing or an error? The backend is down — check the Railway logs.
2. Open `https://blaisetechglobalresources.netlify.app/login`.
3. Log in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`. You are taken straight to `/admin`.

### Step 5 — Secure it
- Log in and check **Users / Staff** for the demo accounts (`admin@blaisetech.com`, `technician@blaisetech.com`, `customer@blaisetech.com`). Delete or change their passwords before real customers use the site.
- Keep `ADMIN_PASSWORD` private. If you ever forget it: set a new `ADMIN_PASSWORD`, add `ADMIN_RESET=true`, let Railway restart once, log in, then **delete `ADMIN_RESET`**.

## 3. If it still doesn't work
| What you see | Cause | Fix |
|---|---|---|
| "Invalid credentials" | Admin not created, or wrong password | Check the Railway log for the ✅ admin line. Use `ADMIN_RESET=true` once. |
| "Network Error" / login button does nothing | `VITE_API_URL` missing or wrong, or CORS | Re-check Step 3, redeploy Netlify. Check `FRONTEND_URL` has no trailing `/`. |
| After login you land on the home page | The account is not an admin | Use the `ADMIN_EMAIL` account; the server upgrades it to admin on restart. |
| Pages show "Page not found" when refreshed | Missing Netlify redirect | The new `public/_redirects` fixes it — redeploy. |
| Sections say "could not load… server may be waking up" | Railway sleeping or down | Wait 30 seconds and refresh; check Railway. |
| Uploaded photos vanish after a redeploy | Railway's disk is temporary | In Railway add a **Volume** mounted at `/app/uploads` (or use Cloudinary). Without it, re-upload after each deploy. |

## 4. What to update in `frontend/src/siteConfig.js`
Fill in **PHONE** (and **WHATSAPP** in the form `2348031234567`). Until you do, the phone and WhatsApp buttons stay hidden instead of showing a fake number.
Confirm the **address** (your report says "100 Amechi Road, Topland" but the site had "9 Umuokwor Ogbodo Street") and edit `ADDRESS_LINES`.
Add a Facebook page URL if you have one.

## 5. Adding real photos
Log in as admin → **Portfolio** → add a project with a photo. Those photos appear on the Home page "Recent Work" section and the Portfolio page automatically. Until a project exists, the Home section stays hidden.

## 6. Turning on online payment later
Set `PAYSTACK_SECRET_KEY` on Railway and `VITE_PAYSTACK_PUBLIC_KEY` on Netlify, then change `ONLINE_PAYMENTS_ENABLED` to `true` in `frontend/src/config.js`. Until then the "Pay Online" buttons are hidden and customers upload a bank-transfer receipt.
