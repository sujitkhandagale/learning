# Java — lesson 20: Thread safety, atomics, and synchronization

Concurrent code may interleave read-modify-write operations. AtomicInteger provides atomic single-value updates. synchronized can protect a multi-field invariant when all accesses use the same lock. A concurrent collection only protects its documented operations; it does not automatically make a multi-operation workflow atomic.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

1000

## Exercise

Explain why volatile int count with count++ would not establish the same guarantee.

## Check your approach

volatile supplies visibility for reads and writes; count++ still consists of a read, addition, and write that can overlap.

## Watch for this

Thread safety is about the whole invariant. Two independent atomic counters can still temporarily disagree if they must change together.
