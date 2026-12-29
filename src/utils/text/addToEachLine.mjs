export function addToEachLine(text, { prefix = "", suffix = "" }) {
  if (prefix === null || suffix === null) return null;

  // Keep each line ending intact, without adding a new line after a final newline.
  return text.replace(/([^\r\n]*)(\r\n|\r|\n|$)/g, (match, line, ending) =>
    match ? prefix + line + suffix + ending : ""
  );
}
