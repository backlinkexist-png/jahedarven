# Google Search Console + Google Analytics 4 setup

## 1. Google values already configured

The supplied Google values are embedded directly in `index.html`:

- Search Console verification token: `Xf81MYAc_I5hh4xVaElxEyiWEx2Ta7XzvNsg5RZy314`
- GA4 Measurement ID: `G-48CX0R2W8V`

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
5. The GA4 destination is configured in the connected Google Tag Manager container; keep its measurement ID aligned with `G-48CX0R2W8V`.
6. Deploy. Realtime reports should show visits when you open the live website.

GA4 page views are tracked for the app's client-side route changes as well as the initial page load.

## 4. Google Tag Manager

The site uses container `GTM-T55SGCTJ`. Its tags are controlled in the Google Tag Manager account, not in this repository. A consented browser check found tags sending to both `G-48CX0R2W8V` and `G-877MXD42JC`.

The current project brief says to keep `G-48CX0R2W8V`. In the GTM account, remove or update the `G-877MXD42JC` tag and ensure only one tag sends each page view. That account-side change is not part of this repository.

After consent, the app pushes `page_view` events for SPA route changes, `generate_lead` after a successfully delivered form, and `email_click`, `whatsapp_click`, and `cta_click` for relevant links. Configure matching GA4 Event tags and mark `generate_lead` as a conversion in the Google accounts if those events should be reported or counted as conversions.

## Notes

- The project does not contain your Google account credentials. The two IDs/tokens must come from your own Google properties.
- Analytics scripts are opt-in through the site's consent banner. Review the privacy/cookie notices and GTM tags against the business's actual legal obligations; this implementation is not legal advice or a compliance guarantee.
