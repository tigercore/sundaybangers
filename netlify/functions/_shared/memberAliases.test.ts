import { test } from "node:test";
import assert from "node:assert/strict";
import { canonicalMemberId } from "./memberAliases.ts";

test("aliased accounts are credited to the main member", () => {
  assert.equal(canonicalMemberId("xjemn9izr7tqw5bc9troryn8u"), "tigercore");
  assert.equal(canonicalMemberId("old", { old: "main" }), "main");
});

test("other ids are unchanged", () => {
  assert.equal(canonicalMemberId("tigercore"), "tigercore");
  assert.equal(canonicalMemberId("mrsalim"), "mrsalim");
  assert.equal(canonicalMemberId("toString"), "toString");
});
