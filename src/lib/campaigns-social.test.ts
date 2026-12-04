import { describe, expect, it } from "vitest";
import { realSocialProfiles } from "./campaigns";

describe("realSocialProfiles", () => {
  it("hides placeholder profiles that point to a network's homepage", () => {
    expect(
      realSocialProfiles([
        { network: "Instagram", handle: "@usuario", url: "https://www.instagram.com/" },
        { network: "TikTok", handle: "@dra.yelin", url: "https://www.tiktok.com/@dra.yelin" },
      ]).map((s) => s.network),
    ).toEqual(["TikTok"]);
  });

  it("hides every current placeholder", () => {
    expect(realSocialProfiles()).toEqual([]);
  });
});
