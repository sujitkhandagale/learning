# React — lesson 23: Optimistic UI and reconciliation

useOptimistic derives a temporary view while an Action is pending. Keep the confirmed state separate and update it only when the operation succeeds. When the Action finishes or fails, reconcile from that authoritative state. This local example simulates a confirmation delay; network mutations also need idempotency and failure policy.

## Source files

- [src/App.jsx](src/App.jsx)

## Environment and run instructions

Use React 19. Replace src/App.jsx and click Complete lesson.

## Expected result

The count increases immediately with a confirming label, then remains after confirmation.

## Exercise

Reject the simulated operation and verify the optimistic value returns to confirmed state.

## Check your approach

Replace the delay promise with one that rejects. Catch it as shown; do not update confirmed, and show the recoverable failure message.

## Watch for this

Optimistic updates are a presentation strategy, not proof of server success. Financial, inventory, and permission-sensitive flows need an appropriate product policy.
