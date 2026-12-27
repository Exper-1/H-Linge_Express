import { describe, expect, it } from "vitest";
import { formatFCFA } from "./utils";

describe("formatFCFA", () => {
  it("formats an amount in FCFA", () => {
    expect(formatFCFA(18400)).toBe("18\u202f400 FCFA");
  });
});
