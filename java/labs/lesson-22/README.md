# Java — lesson 22: Records, pattern matching, and exhaustive switches

A sealed hierarchy can describe success and failure explicitly. Record patterns unpack data in a switch, and an exhaustive switch requires handling every permitted outcome. This makes invalid combinations harder to represent than a group of loosely related flags. These examples require Java 21 and no preview features.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

Loaded Patterns
Failed: missing

## Exercise

Add a third permitted outcome and observe the compile-time error until its branch is handled.

## Check your approach

Introduce record Pending() implements Result, add it to permits, and add case Pending() -> "Waiting".

## Watch for this

A sealed hierarchy does not rule out null. Decide whether null is rejected before switching or handled explicitly.
