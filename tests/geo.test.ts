import { describe, expect, it } from "vitest";
import { countryFromName } from "@/lib/geo";





describe("countryFromName", () => {
  it("resolves common country names to their flag code", () => {
    expect(countryFromName("United States")).toBe("us");
    expect(countryFromName("India")).toBe("in");
    expect(countryFromName("China")).toBe("cn");
    expect(countryFromName("Poland")).toBe("pl");
    expect(countryFromName("Thailand")).toBe("th");
  });

  it("resolves each UK home nation to its own flag code", () => {
    expect(countryFromName("Scotland")).toBe("sct");
    expect(countryFromName("Wales")).toBe("wls");
    expect(countryFromName("England")).toBe("eng");
    expect(countryFromName("Northern Ireland")).toBe("nir");
  });

  it("keeps UK-wide terms on the Union Flag", () => {
    for (const t of ["United Kingdom", "UK", "Britain", "Great Britain"]) {
      expect(countryFromName(t)).toBe("gb");
    }
  });

  it("is case-insensitive", () => {
    expect(countryFromName("united states")).toBe("us");
    expect(countryFromName("INDIA")).toBe("in");
  });

  it("returns null for unknown or missing names", () => {
    expect(countryFromName("nowhere-ville")).toBeNull();
    expect(countryFromName(null)).toBeNull();
    expect(countryFromName(undefined)).toBeNull();
    expect(countryFromName("")).toBeNull();
  });
});
