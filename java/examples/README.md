# Java: Project: a study summary

Build a small command-line report from two source files. Topic owns the data and rejects blank titles. Main owns the application flow. This project uses the classpath, so it does not need module-info.java. The supplied files are in examples/.

## Requirements

Use JDK 21 or newer. The examples use ordinary classes and Java 17-compatible syntax. Save each standalone lesson in its own scratch directory. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `java/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
cd java/examples
javac -d out src/learning/Topic.java src/learning/Main.java
java -cp out learning.Main
```

## Expected result

[x] Variables
[ ] Modules
[x] Collections
2/3 complete

## Exercise

Add one unfinished topic. Then create a Topic with a blank title and observe validation.

Run these commands from java/examples in a terminal starting at the repository root; do not mix this classpath project with lesson 07 output.
