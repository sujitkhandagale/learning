# Java — lesson 09: Enums, BigDecimal, and immutable domain rules

An enum constrains a value to a known set of alternatives. BigDecimal represents decimal arithmetic with explicit scale and rounding. Construct it from a decimal string when exact decimal input matters. Keep validation close to the value object so every caller uses the same rules.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

0.30
PLANNED

## Exercise

Divide one unit among three shares with an explicit two-decimal rounding policy.

## Check your approach

new BigDecimal("1.00").divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP) yields 0.33. Decide how the remaining cent is assigned in a real application.

## Watch for this

BigDecimal.equals compares scale as well as value. Use compareTo when numeric equality, rather than representation equality, is intended.
