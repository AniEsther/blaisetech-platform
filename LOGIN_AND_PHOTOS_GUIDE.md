# Demo logins (created by `npm run seed`)

| Role        | Email                       | Password         |
|-------------|-----------------------------|------------------|
| Admin       | admin@blaisetech.com        | Admin@12345      |
| Technician  | technician@blaisetech.com   | Tech@12345       |
| Customer    | customer@blaisetech.com     | Customer@12345   |

Change or delete these before real customers use the site.
Run the seed against the live database: set the Railway MySQL variables in backend/.env, then `npm run seed`.
(It only creates accounts that do not already exist, so it is safe to run again.)

# Where to add company pictures

1. PORTFOLIO (previous projects) - no code needed
   Login as Admin > Portfolio tab > fill title, description, client, date, choose the photo > "Add to Portfolio".
   One project per entry; upload one photo each. They appear on the public Portfolio page.
   Tip: resize photos to under 1 MB (about 1200 px wide) first.

2. HOME AND ABOUT PAGES (dashed "Add a photo" boxes) - small code change
   a. Put your files in frontend/public/images/  (e.g. home-hero.jpg, about-team.jpg)
   b. In frontend/src/pages/Home.jsx and About.jsx, replace each <PhotoPlaceholder ... /> with:
      <img src="/images/about-team.jpg" alt="Our team on site" style={{ width: '100%', borderRadius: 10 }} />
   c. Commit and push to GitHub; Netlify redeploys automatically.

3. SHOP PRODUCTS - Admin > Inventory, upload an image for each product.
