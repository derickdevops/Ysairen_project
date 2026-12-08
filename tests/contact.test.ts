import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createLimiter,
  isAllowedOrigin,
  validateContact,
} from "../lib/contact.ts";

const valid = {
  name: "Test Visitor",
  email: "visitor@example.com",
  subject: "A professional enquiry",
  message: "I would like to discuss a possible collaboration.",
  website: "",
  startedAt: Date.now() - 5000,
};

test("accepts valid input and trims whitespace", () => {
  const result = validateContact({ ...valid, name: "  Test Visitor  " });
  assert.equal(result.data?.name, "Test Visitor");
  assert.deepEqual(result.errors, {});
});
test("rejects missing, malformed and oversized fields", () => {
  for (const input of [
    null,
    [],
    {},
    { ...valid, email: "bad-email" },
    { ...valid, message: "short" },
    { ...valid, subject: "x".repeat(151) },
    { ...valid, name: "a\nb" },
  ]) {
    assert.equal(validateContact(input).data, undefined);
  }
});
test("does not silently accept non-string input", () => {
  assert.equal(
    validateContact({ ...valid, name: { value: "Hello" } }).data,
    undefined,
  );
});
test("rate limiter bounds requests and resets after the window", () => {
  const allow = createLimiter(2, 1000);
  assert.equal(allow(100), true);
  assert.equal(allow(101), true);
  assert.equal(allow(102), false);
  assert.equal(allow(1100), true);
});

test("accepts the actual host on EC2 and rejects malformed or cross-site origins", () => {
  assert.equal(
    isAllowedOrigin("http://203.0.113.10:3000", "203.0.113.10:3000"),
    true,
  );
  assert.equal(
    isAllowedOrigin(
      "https://portfolio.example",
      "internal:3000",
      "https://portfolio.example",
    ),
    true,
  );
  assert.equal(
    isAllowedOrigin("https://other.example", "portfolio.example"),
    false,
  );
  assert.equal(isAllowedOrigin("null", "localhost:3000"), false);
  assert.equal(isAllowedOrigin("not-a-url", "localhost:3000"), false);
  assert.equal(
    isAllowedOrigin("https://portfolio.example", "internal:3000", "bad-config"),
    false,
  );
});
