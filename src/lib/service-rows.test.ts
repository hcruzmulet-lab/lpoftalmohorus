import { describe, expect, it } from "vitest";
import { nextOpenRow } from "./service-rows";

describe("nextOpenRow", () => {
  it("on touch screens a tap opens a closed row", () => {
    expect(nextOpenRow("cataratas", "glaucoma", false)).toBe("glaucoma");
  });

  it("on touch screens a tap on the open row closes it", () => {
    expect(nextOpenRow("glaucoma", "glaucoma", false)).toBe("");
  });

  it("with hover a click keeps the row open", () => {
    expect(nextOpenRow("glaucoma", "glaucoma", true)).toBe("glaucoma");
    expect(nextOpenRow("cataratas", "glaucoma", true)).toBe("glaucoma");
  });
});
