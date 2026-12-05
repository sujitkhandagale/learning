# Next.js — lesson 12: Cache Components, tags, and revalidation

With Cache Components enabled, use cache can retain serializable server results. cacheLife sets a lifetime profile and cacheTag associates entries with an invalidation key. revalidateTag with max marks entries stale for stale-while-revalidate behavior; it does not mean every caller must immediately receive a newly computed value. Keep request-specific identity outside shared cached results.

## Source files

- [next.config.mjs](next.config.mjs)
- [lib/snapshot.js](lib/snapshot.js)
- [app/actions.js](app/actions.js)
- [app/page.jsx](app/page.jsx)

## Environment and run instructions

Use a fresh Next.js 16 App Router scaffold. Save these files, keep its root layout, run npm run build then npm start, and compare reloads before and after marking the snapshot stale.

## Expected result

Reloads reuse the cached timestamp until its policy or tag invalidation triggers recomputation. A stale value can be served during background revalidation.

## Exercise

Compare updateTag inside a Server Action when immediate read-your-own-writes behavior is required.

## Check your approach

Use updateTag for entries that must expire immediately after an authorized mutation, and test the resulting post-mutation read rather than assuming all invalidators are interchangeable.

## Watch for this

Do not cache per-user results under a shared key. Include the correct identity scope and avoid accessing request APIs inside a shared cache scope.
