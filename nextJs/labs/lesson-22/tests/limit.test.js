import { expect, test } from "vitest";
import { GET } from "../app/api/limit/route.js";
test("rejects an oversized request", async () => {
  const response = await GET(new Request("http://localhost/api/limit?size=1000"));
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({ error: "Invalid size" });
});
test("returns the bounded default", async () => {
  const response = await GET(new Request("http://localhost/api/limit"));
  expect(await response.json()).toEqual({ size: 5 });
});
