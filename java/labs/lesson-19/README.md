# Java — lesson 19: CompletableFuture composition and cancellation

CompletableFuture represents a completion that can be transformed and combined. thenApply transforms a value; thenCompose flattens a dependent asynchronous stage; thenCombine joins independent results. A timeout on a future does not guarantee that external work has stopped. Use an explicit executor for blocking operations.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java Main

## Expected result

6/24

## Exercise

Make one supplier throw and recover with exceptionally.

## Check your approach

Attach .exceptionally(error -> "unavailable") after the combination to provide a display fallback, while recording the cause at the application boundary.

## Watch for this

The common pool is shared. Blocking its worker threads can interfere with unrelated tasks; supply your own appropriately bounded executor.
