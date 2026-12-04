import { describe, expect, it } from "vitest";
import { serviceCatalog, publishedTestimonials, equipment, credentials, testimonials } from "./content";
import { services } from "@/components/landing/site";

describe("serviceCatalog", () => {
  it("lists the six specialties in order", () => {
    expect(serviceCatalog.map((s) => s.id)).toEqual([
      "cataratas",
      "laser",
      "glaucoma",
      "pediatrica",
      "otras-cirugias",
      "valoracion",
    ]);
  });

  it("every catalog entry maps to a form service", () => {
    const ids = services.map((s) => s.id as string);
    for (const s of serviceCatalog) expect(ids).toContain(s.formService);
  });

  it("other surgeries lists the six procedures", () => {
    const other = serviceCatalog.find((s) => s.id === "otras-cirugias");
    expect(other?.details).toEqual([
      "Pterigión",
      "Crosslinking",
      "Anillos corneales",
      "Blefaroplastia",
      "Tumores de párpado y conjuntiva",
      "Heridas de córnea y párpados",
    ]);
  });
});

describe("publishedTestimonials", () => {
  it("returns only published", () => {
    const list = [
      { name: "A", role: "r", content: "c", initials: "A", published: true },
      { name: "B", role: "r", content: "c", initials: "B", published: false },
    ];
    expect(publishedTestimonials(list).map((t) => t.name)).toEqual(["A"]);
  });

  it("hides every current placeholder testimonial", () => {
    expect(testimonials).toHaveLength(4);
    expect(publishedTestimonials()).toEqual([]);
  });
});

it("keeps four equipment entries and four credentials", () => {
  expect(equipment).toHaveLength(4);
  expect(credentials).toHaveLength(4);
});
