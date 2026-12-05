# Next.js — lesson 13: Metadata, sitemaps, and canonical URLs

Metadata should follow the same data and missing-resource decisions as the page. generateMetadata can await route parameters and return a title or canonical URL. A sitemap enumerates canonical public URLs for discovery; it is not an access-control list. Use your actual deployment origin from validated configuration rather than deriving canonical links from an untrusted Host header.

## Source files

- [app/lessons/[id]/page.jsx](app/lessons/[id]/page.jsx)
- [app/sitemap.js](app/sitemap.js)

## Environment and run instructions

Use a separate scaffold and set SITE_ORIGIN to a valid practice origin. Visit /lessons/routing and /sitemap.xml.

## Expected result

The document title includes App Router and the sitemap lists its canonical URL.

## Exercise

Use one shared data loader in the page, metadata function, and sitemap.

## Check your approach

Export the lookup from lib/lessons.js, preserve the same missing-data rule, and list only public published lessons in the sitemap.

## Watch for this

A noindex directive or omitted sitemap URL does not secure private content. Enforce permission on the server.
