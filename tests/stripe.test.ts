import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { verifyStripeSignature } from "../lib/stripe.ts";

const header = (body: string, secret: string, t: number) => `t=${t},v1=${createHmac("sha256", secret).update(`${t}.${body}`).digest("hex")}`;

test("accepts a genuine signature only", () => {
  const h = header("{}", "whsec_test", 1000);
  assert.equal(verifyStripeSignature("{}", h, "whsec_test", 1010), true);
  assert.equal(verifyStripeSignature("{ }", h, "whsec_test", 1010), false);
  assert.equal(verifyStripeSignature("{}", h, "other", 1010), false);
  assert.equal(verifyStripeSignature("{}", h, "whsec_test", 2000), false);
  assert.equal(verifyStripeSignature("{}", "", "whsec_test", 1010), false);
});
