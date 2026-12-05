# Java — lesson 23: JVM memory, profiling, and Flight Recorder

The JVM manages heap memory, but code can still retain objects longer than intended. A leak often means reachable data growing without bounds, such as an unbounded cache. Flight Recorder collects runtime events for diagnosis. Compare representative workloads and allocation patterns instead of inferring a bottleneck from one wall-clock measurement.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

javac --release 21 Main.java
java -XX:StartFlightRecording=filename=study.jfr,dumponexit=true Main
jfr summary study.jfr

## Expected result

The program prints 100000. study.jfr is written, and jfr summary lists recorded event categories.

## Exercise

Retain every batch in an outer list and compare memory observations using a larger controlled workload.

## Check your approach

Add a collection of batches outside the loop. Retention increases because the outer list continues to reference each batch; remove it after the experiment.

## Watch for this

Tiny runs are dominated by startup and JIT warmup. Use a proper benchmark harness for performance claims, not this teaching loop.
