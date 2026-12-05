# Java — lesson 24: HTTP clients, timeouts, and application packaging

HttpClient reuses connection resources, while HttpRequest describes one call. Set both a connection timeout and a request timeout, inspect response status, and use HTTPS for real remote services. A JAR groups compiled classes and can identify the main class. These are separate concerns: packaging does not configure networking or production secrets.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

Start the repository HTTP server on port 8000. In this lab directory:
javac --release 21 -d out Main.java
jar --create --file study.jar --main-class Main -C out .
java -jar study.jar

## Expected result

Loaded tutorial library

## Exercise

Stop the local server and distinguish a connection failure from an HTTP 404.

## Check your approach

A stopped server causes send to throw; a missing path returns a response with status 404 and triggers the explicit status check.

## Watch for this

Do not retry arbitrary mutations automatically. A retry policy must consider idempotency, deadlines, and whether a previous attempt may have succeeded.
