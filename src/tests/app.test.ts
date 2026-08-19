import { describe, test, expect } from "@jest/globals";

describe("Tests in the app.ts file", () => {
  test("should be true", () => {
    const num1: number = 10;
    const num2: number = 5;
    const result: number = num1 + num2;

    expect(result).toBe(num1 + num2);
  });
});
