# Java — lesson 13: Streams, collectors, and Optional

Streams describe transformations over a source and execute when a terminal operation is invoked. Collectors support grouping and reduction. Optional represents a possibly absent result from operations such as findFirst; it is not a substitute for every nullable field. Keep stream functions free of mutations to shared state.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

{java=50, web=15}
none

## Exercise

Compute the average duration in each group instead of the sum.

## Check your approach

Replace summingInt with averagingInt. The java average is 25.0 and web is 15.0.

## Watch for this

A stream cannot be reused after a terminal operation. Create a new stream from the collection for a second report.
