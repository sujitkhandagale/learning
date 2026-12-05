// @vitest-environment jsdom
import React from "react";
import { afterEach, expect, test } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Counter from "./Counter.jsx";
afterEach(cleanup);
test("increments from the user control", () => {
  render(<Counter />);
  fireEvent.click(screen.getByRole("button", { name: "Completed 0" }));
  expect(screen.getByRole("button", { name: "Completed 1" })).toBeTruthy();
});
