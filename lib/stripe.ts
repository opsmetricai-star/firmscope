import { createHmac, timingSafeEqual } from "node:crypto";

/** Checks a Stripe-Signature header against the raw request body. */
export function verifyStripeSignature(body: string, header: string, secret: string, now = Date.now() / 1000) {
  const parts = header.split(",").map((p) => p.split("="));
  const time = parts.find(([k]) => k === "t")?.[1];
  if (!secret || !time || !(Math.abs(now - Number(time)) <= 300)) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${time}.${body}`).digest("hex"));
  return parts.some(([k, v]) => {
    const given = Buffer.from(v ?? "");
    return k === "v1" && given.length === expected.length && timingSafeEqual(given, expected);
  });
}
