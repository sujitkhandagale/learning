# Spring Boot — lesson 18: OAuth2 resource servers and scoped authorization

A resource server validates bearer tokens; it does not implement a login provider. Configure an actual issuer and validate claims through Spring Security. The companion JWT profile accepts only bearer authentication for its API and uses method security for the write scope. CSRF is ignored only for the stateless bearer API path, not for arbitrary session-based pages.

## Source files

- [src/main/java/learning/advanced/JwtSecurityConfig.java](src/main/java/learning/advanced/JwtSecurityConfig.java)
- [src/main/java/learning/advanced/ScopedStudyOperations.java](src/main/java/learning/advanced/ScopedStudyOperations.java)
- [src/main/resources/application-jwt.properties](src/main/resources/application-jwt.properties)

## Environment and run instructions

The default companion tests use the non-JWT profile. To exercise JWT, use an authorized test issuer, set STUDY_ISSUER and STUDY_PASSWORD, and activate the jwt profile. Obtain a real test token from that issuer; do not fabricate an unsigned token.

## Expected result

Anonymous API calls are rejected. Tokens must pass the configured resource-server verification, and the scoped service rejects identities without lessons.write.

## Exercise

Add audience validation matching this API’s registered resource identifier.

## Check your approach

Configure an additional supported token validator and test correct issuer/wrong audience, expired tokens, and missing scope separately.

## Watch for this

Issuer and signature validation alone do not prove that every token is intended for this API. Configure audience and business authorization explicitly.
