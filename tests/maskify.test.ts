import { describe, expect, it } from "vitest";

import { maskify } from "../src/examples/maskify";

describe("maskify", () => {
  it("masks all but the last 4 digits by default", () => {
    expect(maskify("4556364607935616")).toBe("############5616");
  });

  it("handles numbers and bigints by coercing to string", () => {
    expect(maskify(1234567890123456)).toBe("############3456");
    expect(maskify(1234n)).toBe("1234");
  });

  it("returns original when length is shorter than visible digits", () => {
    expect(maskify("abc", 4)).toBe("abc");
  });

  it("supports custom visibility and mask character", () => {
    expect(maskify("openai", 2, "*")).toBe("****ai");
    expect(maskify("openai", 0, "*")).toBe("******");
  });

  it("throws on invalid configuration", () => {
    expect(() => maskify("1234", -1)).toThrow(RangeError);
    expect(() => maskify("1234", 2, "")).toThrow(RangeError);
  });
});
