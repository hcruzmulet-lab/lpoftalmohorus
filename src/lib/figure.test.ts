import { describe, expect, it } from "vitest";
import { formatFigure, parseFigure } from "./figure";

describe("parseFigure", () => {
  it.each([
    ["15+", { prefix: "", value: 15, suffix: "+" }],
    ["99%", { prefix: "", value: 99, suffix: "%" }],
    ["+10k", { prefix: "+", value: 10, suffix: "k" }],
    ["+500", { prefix: "+", value: 500, suffix: "" }],
    ["4.9", { prefix: "", value: 4.9, suffix: "" }],
  ])("separa %s", (text, expected) => {
    expect(parseFigure(text)).toEqual(expected);
  });

  it("devuelve null si no hay número", () => {
    expect(parseFigure("24/7 sí")).toEqual({ prefix: "", value: 24, suffix: "/7 sí" });
    expect(parseFigure("sin número")).toBeNull();
  });
});

describe("formatFigure", () => {
  it("respeta los decimales del valor final", () => {
    expect(formatFigure({ prefix: "", value: 4.9, suffix: "" }, 2.345)).toBe("2.3");
    expect(formatFigure({ prefix: "+", value: 10, suffix: "k" }, 6.7)).toBe("+7k");
    expect(formatFigure({ prefix: "", value: 99, suffix: "%" }, 99)).toBe("99%");
  });
});
