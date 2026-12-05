# Next.js — lesson 14: Images, fonts, and layout stability

The Image component uses intrinsic dimensions to reserve an aspect ratio and reduce layout shift. Local assets can avoid arbitrary remote image fetching. When remote assets are required, constrain remotePatterns to expected origins and paths. Local font files can be integrated with next/font/local when you have the files and appropriate usage rights.

## Source files

- [app/page.jsx](app/page.jsx)

## Environment and run instructions

Place an actual 640-by-360 practice image at public/course-cover.png in a separate scaffold. Replace app/page.jsx and run npm run dev.

## Expected result

The image renders responsively without losing its reserved aspect ratio.

## Exercise

Add a local font to a fresh scaffold using next/font/local.

## Check your approach

Store a licensed .woff2 file, load it with localFont({ src: "./font.woff2", display: "swap" }), and apply its generated className in the layout.

## Watch for this

The image file is a prerequisite asset, not included by this code block. Do not use a remote wildcard as a shortcut to allow arbitrary user URLs.
