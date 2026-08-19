import { describe, test, expect } from "@jest/globals";
import { getUserById } from "../../js-foundation/03-callbacks";

describe("03-callbacks.ts file tests integration", () => {
  test("getUserById should returns an error if user does not exists", (done) => {
    const id = "10";
    getUserById(id, (err, user) => {
      expect(err).toBe(`User not found with id ${id}`);
      expect(user).toBeUndefined();
    });
    done();
  });
  test("getUserById should user if user exists", (done) => {
    const id = "1";
    getUserById(id, (err, user) => {
      expect(err).toBeUndefined();
      expect(user).toEqual({ id, name: "John Doe" });
    });
    done();
  });
});
