import test from "node:test";
import assert from "node:assert/strict";
import { dueAt } from "./review.mjs";
test("uses the supplied clock", () => assert.equal(dueAt(2, () => 1000), 121000));
test("rejects negative intervals", () => assert.throws(() => dueAt(-1), RangeError));
