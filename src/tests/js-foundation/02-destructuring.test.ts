import { characters } from "../../js-foundation/02-destructuring";

import { describe, test, expect } from "@jest/globals";

describe("02-destructuring.ts file tests integration", () => {
  test("character should contains Flash", () => {
    expect(characters).toContain("Flash");
  });

  test("character should contains Flash and Superman", () => {
    const [flash, superman] = characters;
    expect(flash).toContain("Flash");
    expect(superman).toBe("Superman");
  });
});
