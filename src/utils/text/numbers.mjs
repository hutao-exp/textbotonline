function addCommas(digits) {
  if (digits.length <= 3) return digits;
  const firstGroupLength = digits.length % 3 || 3;
  const groups = [digits.slice(0, firstGroupLength)];
  for (let i = firstGroupLength; i < digits.length; i += 3) {
    groups.push(digits.slice(i, i + 3));
  }
  return groups.join(",");
}

export function extractNumbers(text) {
  const matches = String(text ?? "").match(
    /(?:(?<![\p{L}\p{M}\p{N}])-)?(?:\d{1,3}(?:,\d{3})+(?!\d)|\d+)(?:\.\d+)?/gu
  );
  return matches ? matches.join(" ") : "";
}

export function formatNumbers(text) {
  return String(text ?? "").replace(
    /(?<![\d.])(\d+)(\.\d+)?/g,
    (_, integerPart, decimalPart = "") =>
      `${addCommas(integerPart)}${decimalPart}`
  );
}
