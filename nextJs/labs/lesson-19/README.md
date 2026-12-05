# Next.js — lesson 19: Parallel data loading and streaming boundaries

Independent asynchronous work can start together. Suspense places a pending boundary around a slower server region so another region can be delivered first. Avoid fetching a parent result only to block all children unnecessarily. These timers simulate server latency and should be replaced by real bounded data access in a feature.

## Source files

- [app/page.jsx](app/page.jsx)

## Environment and run instructions

Use a separate Next.js scaffold without Cache Components, replace app/page.jsx, and request the page through the dev server.

## Expected result

The page contains the immediate dashboard region and the completed report; the fallback may be visible while the report is pending.

## Exercise

Start two independent real data calls before awaiting Promise.all.

## Check your approach

Create both promises first and then await their combined result. Keep any true dependency sequential and define a timeout/error policy for each call.

## Watch for this

Buffering by a browser, reverse proxy, or development tooling can hide streaming. Test production delivery rather than assuming visible timing proves the transport behavior.
