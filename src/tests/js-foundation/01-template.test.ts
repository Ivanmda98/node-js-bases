import { test, describe, expect } from "@jest/globals";
import { emailTemplate } from "../../js-foundation/01-template";

describe("01-template.ts files tests integration", () => {
  test("emailTemplate should contains a greeting", () => {
    expect(emailTemplate).toContain("Hi, ");
  });

  test("emailTemplate should contains {{name}} and {{orderId}}", () => {
    expect(emailTemplate).toMatch(/{{name}}/);
    expect(emailTemplate).toMatch(/{{orderId}}/);
  });
});
