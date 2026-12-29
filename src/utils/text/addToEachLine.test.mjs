import assert from "node:assert/strict";
import test from "node:test";
import { addToEachLine } from "./addToEachLine.mjs";

test("adds a prefix or suffix to every line", () => {
  assert.equal(addToEachLine("a\nb", { prefix: "> " }), "> a\n> b");
  assert.equal(addToEachLine("a\nb", { suffix: ";" }), "a;\nb;");
});

test("Cancel returns null so the tool keeps its previous output", () => {
  assert.equal(addToEachLine("a\nb", { prefix: null }), null);
  assert.equal(addToEachLine("a\nb", { suffix: null }), null);
});

test("confirming an empty prefix or suffix leaves the text unchanged", () => {
  assert.equal(addToEachLine("a\nb", { prefix: "" }), "a\nb");
  assert.equal(addToEachLine("a\nb", { suffix: "" }), "a\nb");
  assert.equal(addToEachLine("", { prefix: "> " }), "");
});

test("preserves blank lines and line endings without adding a trailing line", () => {
  const text = "a\r\n\r\nb\rc\n";
  assert.equal(addToEachLine(text, { prefix: ">" }), ">a\r\n>\r\n>b\r>c\n");
  assert.equal(addToEachLine(text, { suffix: ";" }), "a;\r\n;\r\nb;\rc;\n");
});

test("treats dollar signs literally and preserves whitespace and Unicode", () => {
  assert.equal(addToEachLine(" café ", { prefix: "$&" }), "$& café ");
  assert.equal(addToEachLine("中文\nاردو 👋", { suffix: "$1" }), "中文$1\nاردو 👋$1");
});
