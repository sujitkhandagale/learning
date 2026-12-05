import test from "node:test";
import assert from "node:assert/strict";
import { mayEdit } from "./policy.mjs";
const lesson = { id: 1, ownerId: "student-a" };
test("owner can edit", () => assert.equal(mayEdit({ id: "student-a", role: "student" }, lesson), true));
test("another student cannot edit", () => assert.equal(mayEdit({ id: "student-b", role: "student" }, lesson), false));
test("anonymous access is denied", () => assert.equal(mayEdit(null, lesson), false));
