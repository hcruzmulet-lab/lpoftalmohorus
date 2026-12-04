import { describe, expect, it } from "vitest";
import { heroFrame } from "./hero-motion";

describe("heroFrame", () => {
  it("starts on the glasses with the copy interactive and the doctor scene inert", () => {
    const f = heroFrame(0, 20, false);
    expect(f.scale).toBe(1);
    expect(f.copy).toBe(1);
    expect(f.reveal).toBe(0);
    expect(f.copyInert).toBe(false);
    expect(f.sceneInert).toBe(true);
  });

  it("ends on the doctor scene with the intro copy inert", () => {
    const f = heroFrame(1, 20, false);
    expect(f.scale).toBeCloseTo(20);
    expect(f.reveal).toBe(1);
    expect(f.copyInert).toBe(true);
    expect(f.sceneInert).toBe(false);
  });

  it("keeps the scene inert while it is still fading in", () => {
    expect(heroFrame(0.75, 20, false).sceneInert).toBe(true);
  });

  it("does not tween when the user prefers reduced motion", () => {
    for (const p of [0.1, 0.3, 0.45]) {
      const f = heroFrame(p, 20, true);
      expect(f.scale).toBe(1);
      expect(f.doc).toBe(0);
      expect(f.copy).toBe(1);
    }
    for (const p of [0.55, 0.8, 1]) {
      const f = heroFrame(p, 20, true);
      expect(f.scale).toBe(20);
      expect(f.doc).toBe(1);
      expect(f.frame).toBe(0);
      expect(f.reveal).toBe(1);
    }
  });
});
