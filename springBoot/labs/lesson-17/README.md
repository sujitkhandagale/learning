# Spring Boot — lesson 17: Security filter chains, CSRF, and method boundaries

A SecurityFilterChain matches and authorizes requests before controller code runs. Keep an explicit default rule so unmatched application routes do not silently become public. The companion’s default local profile uses Basic authentication and retains CSRF protection for unsafe requests. Basic credentials are only encoded, so use HTTPS in any real deployment.

## Source files

- [src/main/java/learning/advanced/BasicSecurityConfig.java](src/main/java/learning/advanced/BasicSecurityConfig.java)

## Environment and run instructions

Run the full companion and compare unauthenticated /actuator/health with /advanced/lessons. Then request the lesson API with the configured Basic user.

## Expected result

Health can be read without authentication; the lesson API returns 401 without credentials and 200 with valid credentials.

## Exercise

Write a request test showing an unsafe authenticated request still needs a valid CSRF token in this profile.

## Check your approach

Use Spring Security’s supported test helpers or a real token-bearing browser flow, assert rejection without the token, then success only with the correct token and permission.

## Watch for this

Do not remove CSRF protection merely because an endpoint returns JSON. The relevant question is how browsers attach authentication credentials.
