# Java — lesson 15: Dates, time zones, text, and regular expressions

Instant represents a point on the timeline, LocalDate represents a date without a zone, and ZonedDateTime combines calendar fields with zone rules. Always choose a zone when showing an instant. Pattern compiles a regular expression for repeated use. Treat locale and format as presentation choices rather than stored business facts.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

2026-01-01 05:30
true

## Exercise

Display the same instant in UTC and reject a slug beginning with a digit.

## Check your approach

Use ZoneId.of("UTC") for the display; matcher("1java").matches() is false.

## Watch for this

LocalDateTime has no time zone. It cannot uniquely identify a global event by itself.
