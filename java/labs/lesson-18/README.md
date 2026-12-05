# Java — lesson 18: Executors and virtual threads

An executor owns task execution and returns Future handles. Virtual threads are lightweight threads suited to large numbers of blocking tasks; they do not make CPU work faster. Close the executor to wait for submitted tasks to finish. Resource limits such as database pools still apply even when thread creation is inexpensive.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

Use JDK 21+. Run javac --release 21 Main.java, then java Main.

## Expected result

modules
concurrency

## Exercise

Compare the same code with Executors.newFixedThreadPool(2).

## Check your approach

Replace the executor factory and keep the tasks unchanged. The output is the same; the scheduling and thread resource costs differ.

## Watch for this

Do not create unbounded access to a constrained downstream service just because virtual threads are available.
