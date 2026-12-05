# Java — lesson 14: NIO files and resource ownership

Path represents a filesystem location and Files provides common operations. Some APIs such as Files.lines return a stream tied to an open resource. A try-with-resources statement closes AutoCloseable resources even if processing throws. Choose streaming for large inputs and explicit encodings for portable text.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

2

## Exercise

Count only lines beginning with S.

## Check your approach

Replace the predicate with s -> s.startsWith("S"); the count becomes 1.

## Watch for this

Files.readAllLines loads the whole file. An unclosed Files.lines stream can retain a file descriptor.
