export function containsUnsupportedPdfColor(value) {
  return (
    typeof value === "string" &&
    /(?:oklch|oklab|lch|lab|hwb|color-mix|light-dark|device-cmyk|\bvar\()/i.test(
      value,
    )
  );
}

export function isUsablePdfStyleValue(value) {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    !containsUnsupportedPdfColor(value)
  );
}
