import { describe, expect, it } from "vitest";

import { isPangram } from "../src/isPangram";

describe("isPangram", () => {
  it("returns true for the canonical pangram", () => {
    expect(isPangram("The quick brown fox jumps over the lazy dog.")).toBe(true);
  });

  it("returns false when letters are missing", () => {
    expect(isPangram("This is not a pangram.")).toBe(false);
    expect(isPangram("abcdefghijklmnopqrstuvwyz")).toBe(false);
  });

  it("handles uppercase only phrases", () => {
    expect(isPangram("PACK MY BOX WITH FIVE DOZEN LIQUOR JUGS")).toBe(true);
  });

  it("ignores punctuation, digits, and whitespace", () => {
    expect(isPangram("Sphinx of black quartz, judge my vow! 123")).toBe(true);
  });

  it("short-circuits when all letters are found", () => {
    expect(isPangram("abcdefghijklmnopqrstuvwxyz")).toBe(true);
  });
});
