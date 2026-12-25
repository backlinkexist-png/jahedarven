# Google Search Console + Google Analytics 4 setup

## 1. Google values already configured

The supplied Google values are embedded directly in `index.html`:

- Search Console verification token: `Xf81MYAc_I5hh4xVaElxEyiWEx2Ta7XzvNsg5RZy314`
- GA4 Measurement ID: `G-877MXD42JC`

No `.env` file or Vercel environment variables are required for these two integrations. Deploy the updated site, then complete verification in Search Console and check GA4 Realtime.

## 2. Search Console

1. Open https://search.google.com/search-console/
2. Add the exact production URL as a **URL-prefix** property (for example `https://yourdomain.com/`).
3. Choose **HTML tag** verification and copy the token from the meta tag's `content` value.
4. Put that token in `VITE_GOOGLE_SITE_VERIFICATION`.
5. Deploy, then click **Verify** in Search Console.
6. In **Indexing → Sitemaps**, submit `https://yourdomain.com/sitemap.xml`.

The sitemap and robots file currently use the site's configured canonical domain. If your production domain differs, update `BRAND.siteUrl` in `src/data/siteData.ts`, `public/sitemap.xml`, and `public/robots.txt` before deployment.

## 3. Google Analytics 4

1. Open https://analytics.google.com/
2. Create or select a GA4 property.
3. Go to **Admin → Data streams → Web**.
4. Enter your production website URL and copy the Measurement ID (`G-...`).
5. The Measurement ID is already in `index.html`; deploy the updated site.
6. Deploy. Realtime reports should show visits when you open the live website.

GA4 page views are tracked for the app's client-side route changes as well as the initial page load.

## Notes

- The project does not contain your Google account credentials. The two IDs/tokens must come from your own Google properties.
- For UK/EU visitors, configure an appropriate cookie consent solution and block analytics storage until consent where required by applicable privacy rules.
