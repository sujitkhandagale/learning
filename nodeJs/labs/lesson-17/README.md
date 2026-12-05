# Node.js — lesson 17: Worker threads for CPU-bound work

Worker threads execute JavaScript in separate V8 isolates inside one process. Use them for CPU-heavy work, while asynchronous I/O usually needs no worker. Messages copy or transfer data. A production workload normally reuses a bounded worker pool instead of creating a worker for every tiny request.

## Source files

- [worker.mjs](worker.mjs)
- [main.mjs](main.mjs)

## Environment and run instructions

Save both files together. Run node main.mjs.

## Expected result

5000050000

## Exercise

Add cancellation for a job that exceeds a deadline.

## Check your approach

Start a timeout that calls worker.terminate(), reject the pending job, and clear the timeout when the job settles.

## Watch for this

Messages themselves have cost. Sending a huge object graph repeatedly can remove the benefit of moving computation.
