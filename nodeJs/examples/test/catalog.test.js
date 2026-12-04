import test from "node:test";
import assert from "node:assert/strict";
import { listLessons } from "../src/catalog.js";

test("done filter returns only completed lessons", () => {
  assert.deepEqual(listLessons(true).map((lesson) => lesson.title), ["Modules"]);
});
test("returned data does not expose internal objects", () => {
  const copy = listLessons();
  copy[0].title = "Changed";
  assert.equal(listLessons()[0].title, "Modules");
});
