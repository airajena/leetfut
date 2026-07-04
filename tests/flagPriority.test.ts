import { describe, expect, it } from "vitest";
import { pickFlag } from "@/lib/flagPriority";





describe("pickFlag", () => {
  it("prefers a valid override above the LeetCode country", () => {
    expect(pickFlag("fr", "us")).toBe("fr");
    expect(pickFlag("FR", "us")).toBe("fr"); 
  });

  it("falls back to LeetCode country when there's no override", () => {
    expect(pickFlag(null, "us")).toBe("us");
    expect(pickFlag("", "us")).toBe("us");
  });

  it("skips invalid values rather than emitting them", () => {
    
    expect(pickFlag("zz", "us")).toBe("us");
    
    expect(pickFlag("zz", "eu")).toBeNull();
  });

  it("returns null when nothing valid is provided", () => {
    expect(pickFlag(null, null)).toBeNull();
    expect(pickFlag(undefined, "")).toBeNull();
  });
});
