import assert from "node:assert/strict";
import test from "node:test";
import { extractNumbers, formatNumbers } from "./numbers.mjs";

test("extractNumbers matches the issue #27 example", () => {
  assert.equal(extractNumbers("ab12 cd3 4.5 -6"), "12 3 4.5 -6");
});

test("extractNumbers keeps thousands-comma numbers together", () => {
  assert.equal(extractNumbers("total 1,234,567 paid"), "1,234,567");
  assert.equal(extractNumbers("-1,234,567.89"), "-1,234,567.89");
  assert.equal(extractNumbers("1,234 and 56,789.01"), "1,234 56,789.01");
});

test("extractNumbers splits non-thousands comma lists", () => {
  assert.equal(extractNumbers("1,2,3"), "1 2 3");
  assert.equal(extractNumbers("1,2345"), "1 2345");
  assert.equal(extractNumbers("1234,567"), "1234 567");
});

test("extractNumbers distinguishes negative signs from hyphens", () => {
  assert.equal(extractNumbers("UTF-8 foo-6 2026-12-27"), "8 6 2026 12 27");
  assert.equal(extractNumbers("(-6, -3.5) and x=-42"), "-6 -3.5 -42");
  assert.equal(extractNumbers("café-6"), "6");
  assert.equal(extractNumbers("cafe\u0301-6"), "6");
  assert.equal(extractNumbers("اَ-6"), "6");
});

test("extractNumbers handles empty, text-only, and multiline input", () => {
  assert.equal(extractNumbers(""), "");
  assert.equal(extractNumbers(null), "");
  assert.equal(extractNumbers("no numbers here"), "");
  assert.equal(extractNumbers("line1: 10\nline2: -20.5\nline3: 300"), "1 10 2 -20.5 3 300");
});

test("formatNumbers matches the issue #27 example", () => {
  assert.equal(formatNumbers("1234567 and 1234.5678"), "1,234,567 and 1,234.5678");
});

test("formatNumbers preserves surrounding text, signs, and decimals", () => {
  assert.equal(formatNumbers(""), "");
  assert.equal(formatNumbers(null), "");
  assert.equal(formatNumbers("no numbers here"), "no numbers here");
  assert.equal(formatNumbers("-1234567.8901"), "-1,234,567.8901");
  assert.equal(formatNumbers("already 1,234,567 and 1000"), "already 1,234,567 and 1,000");
  assert.equal(formatNumbers("price is 1000."), "price is 1,000.");
  assert.equal(formatNumbers("v1.2.3456"), "v1.2.3456");
  assert.equal(formatNumbers("line1: 10000\nline2: قیمت 1234567 ہے 🚀"), "line1: 10,000\nline2: قیمت 1,234,567 ہے 🚀");
});

test("formatNumbers preserves precision on very large integers", () => {
  const digits = "1".repeat(100_000);
  const expected = digits.replace(/^1/, "1,").replace(/(\d{3})(?=\d)/g, "$1,");
  assert.equal(formatNumbers(digits), expected);
});
