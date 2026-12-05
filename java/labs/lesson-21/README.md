# Java — lesson 21: Annotations, reflection, and metadata

Annotations attach metadata to declarations. Runtime retention keeps an annotation available to reflection. Reflection can discover constructors and methods, but unchecked dynamic invocation loses compile-time guarantees. Use it at deliberate framework or plugin boundaries and avoid opening private fields unnecessarily.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

advanced-java
Course

## Exercise

Remove the annotation and handle getAnnotation returning null.

## Check your approach

Check topic == null before accessing value and return an explicit fallback such as unclassified.

## Watch for this

Reflection may be restricted by module boundaries. Treat access failures as a design signal rather than automatically enabling unrestricted access.
