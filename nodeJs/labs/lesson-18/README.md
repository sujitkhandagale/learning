# Node.js — lesson 18: Child processes without shell interpolation

A child process has a separate operating-system process boundary. spawn streams its output and accepts an argument array. Keep shell mode disabled when arguments can contain user data. Handle process-start failure and nonzero exit status separately. Worker threads and child processes have different memory and isolation costs.

## Source files

- [main.mjs](main.mjs)

## Environment and run instructions

node main.mjs

## Expected result

modules; not a shell command

## Exercise

Run a child that exits with code 2 and observe the rejected promise.

## Check your approach

Change the child code to process.exit(2); the wrapper rejects with Exit 2.

## Watch for this

shell: false avoids shell syntax parsing, but it does not validate the target tool’s own flags. Allowlist commands and constrain their arguments.
