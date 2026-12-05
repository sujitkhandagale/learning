# Spring Boot — lesson 20: Caching and explicit invalidation

Caching can reduce repeated read cost, but invalidation and identity scope are part of correctness. Cache only values whose consistency policy is understood. The companion caches a selected title value rather than an entity graph. Proxy interception rules apply to both caching and invalidation, so an internal self-call can bypass the expected behavior.

## Source files

- [src/main/java/learning/advanced/StudyCacheConfig.java](src/main/java/learning/advanced/StudyCacheConfig.java)
- [src/main/java/learning/advanced/CachedLessonTitles.java](src/main/java/learning/advanced/CachedLessonTitles.java)

## Environment and run instructions

Run the full companion. In a managed integration test, create a lesson, call title twice, inspect query counts, call forget, then read again.

## Expected result

Repeated reads can use the configured cache; eviction causes a later read to load again.

## Exercise

Choose a bounded production cache and test cross-instance invalidation requirements.

## Check your approach

Use a maintained provider with a measured size/expiry policy and decide whether updates need shared invalidation, versioned keys, or a deliberately stale window.

## Watch for this

The default simple cache is an in-process teaching store. It is not a distributed cache or an automatic data-consistency solution.
