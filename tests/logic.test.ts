import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCsv } from "../lib/csv.ts";
import { bestMatch } from "../lib/waterfall.ts";

test("csv handles quotes, CRLF and blank lines", () => {
  assert.deepEqual(parseCsv('Name,Notes\r\nAcme,"a, ""b""\nc"\r\n\r\n'), [{ name: "Acme", notes: 'a, "b"\nc' }]);
});
test("agreement and recency beat a stale single source", () => {
  const m = bestMatch([
    { value: "old@x.com", source: "a", reliability: 4, observedAt: "2023-01-01" },
    { value: "new@x.com", source: "b", reliability: 3, observedAt: "2026-11-01" },
    { value: "NEW@x.com", source: "c", reliability: 3, observedAt: null },
  ], new Date("2026-12-01"));
  assert.equal(m?.value, "new@x.com");
  assert.deepEqual(m?.sources, ["b", "c"]);
});
test("blank candidates give null", () => {
  assert.equal(bestMatch([{ value: " ", source: "a", reliability: 5, observedAt: null }]), null);
});
