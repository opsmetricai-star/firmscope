import { test } from "node:test";
import assert from "node:assert/strict";
import { pickSiteUrl } from "../lib/site-url.ts";

test("live requests never produce localhost links", () => {
  assert.equal(pickSiteUrl("http://localhost:3000", "app.example.com", "https"), "https://app.example.com");
  assert.equal(pickSiteUrl("https://www.example.com/", "x.vercel.app", "https"), "https://www.example.com");
  assert.equal(pickSiteUrl(undefined, "localhost:3000", null), "http://localhost:3000");
});
