# Java — lesson 11: Generics, bounds, and wildcards

A generic method declares a type parameter instead of accepting an arbitrary Object. Upper bounds limit valid types. A producer-extends wildcard accepts a collection that supplies some subtype of a type; consumer-super permits writing values into a collection of that type or a supertype. Generic collections are invariant: List<Integer> is not List<Number>.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

[1, 2, 3]

## Exercise

Copy the numbers into a List<Object>. Then try a List<String> target and read the compiler error.

## Check your approach

A new ArrayList<Object>() works; an ArrayList<String>() does not accept Integer values. Keep the target typed instead of casting.

## Watch for this

Raw List or unchecked casts remove the guarantee that makes the generic method useful.
