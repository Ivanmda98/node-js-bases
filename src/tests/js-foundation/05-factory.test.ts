import { describe, test, expect } from "@jest/globals";
import { buildMakePerson } from "../../js-foundation/05-factory";

describe("04-facory.ts file tests integration", () => {
  const getUUID = () => "12345";
  const getAge = () => 30;
  test("buildMakePerson should returns an error if user does not exists", () => {
    const makePerson = buildMakePerson({ getUUID, getAge });
    expect(typeof makePerson).toBe("function");
  });

  test("makePerson should be a person", () => {
    const makePerson = buildMakePerson({ getUUID, getAge });
    const personObj = { name: "John", birthdate: "1985-10-21" };
    const person = makePerson(personObj);

    expect(person).toEqual({
      id: "12345",
      name: "John",
      birthdate: "1985-10-21",
      age: 30,
    });
  });
});
