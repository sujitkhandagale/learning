# Java — lesson 12: Sets, maps, equality, and ordering

A Set represents unique values, a Map associates keys with values, and a Comparator defines ordering. Hash-based collections depend on equals and hashCode agreeing. Records generate both from their components. Mutable map keys are dangerous when their equality-relevant fields change after insertion.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

[java, web]
2
Maps

## Exercise

Group titles by their first letter in a Map<Character, List<String>>.

## Check your approach

Use computeIfAbsent(firstLetter, key -> new ArrayList<>()).add(title) for each title.

## Watch for this

HashMap iteration order is unspecified. Use an ordered map or sort entries before producing a report.
