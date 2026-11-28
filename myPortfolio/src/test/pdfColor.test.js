import { describe, expect, it } from "vitest";
import {
  containsUnsupportedPdfColor,
  isUsablePdfStyleValue,
} from "../utils/pdfColor";

describe("resume PDF color sanitization", () => {
  it.each([
    "oklch(55% 0.045 176)",
    "oklab(55% 0.01 0.02)",
    "color-mix(in oklch, red 50%, white)",
    "light-dark(#ffffff, #202522)",
    "hwb(120 0% 0%)",
    "lab(55% 12 -30)",
    "device-cmyk(0.1 0.2 0.3 0.4)",
    "var(--primary-color)",
  ])("rejects unsupported color function: %s", (value) => {
    expect(containsUnsupportedPdfColor(value)).toBe(true);
    expect(isUsablePdfStyleValue(value)).toBe(false);
  });

  it("allows standard PDF-safe CSS values", () => {
    expect(containsUnsupportedPdfColor("rgb(32, 37, 34)")).toBe(false);
    expect(isUsablePdfStyleValue("#202522")).toBe(true);
    expect(isUsablePdfStyleValue("16px")).toBe(true);
    expect(isUsablePdfStyleValue("grid")).toBe(true);
    expect(isUsablePdfStyleValue("container")).toBe(true);
  });
});
