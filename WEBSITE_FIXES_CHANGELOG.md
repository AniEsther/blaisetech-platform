# What was fixed on the website

**Contact details:** one file (`frontend/src/siteConfig.js`) now holds the details. Real email and Instagram added; fake phone number removed (hidden until you add the real one); tap-to-call, WhatsApp and email links.
**Footer:** real social icons and links (no more `#` links), legal links.
**Photos:** "Add a photo" boxes removed. Home "Recent Work" and Portfolio now show photos uploaded through the admin dashboard; projects without a photo show a neutral branded tile.
**Unverified claims removed:** "500+ jobs", "10+ years", "100% licensed", "workmanship guarantee".
**Search and sharing:** page description, per-page browser titles, favicon, social-share image, structured business data, `robots.txt`, `sitemap.xml`.
**Refresh/share links:** `_redirects` and `netlify.toml` stop "Page not found" on refresh.
**Branded 404 page**, **Privacy Policy** and **Terms of Service** pages, consent notes on Sign Up and Contact.
**Loading / error messages** on Services, Shop, Careers, Portfolio instead of silently empty sections.
**Speed:** Paystack script loads only when a customer pays online.
**Online payment:** "Pay Online" buttons hidden until payments are switched on.
**Accessibility:** visible keyboard focus, better contrast on dark sections, lazy-loaded images, reduced-motion support.
**Production connection:** `VITE_API_URL` support so the Netlify site talks to the Railway backend, including uploaded files and receipts.
**Backend:** admin account created automatically from `ADMIN_EMAIL` / `ADMIN_PASSWORD`; CORS locked to `FRONTEND_URL`; `/api/health` check.
