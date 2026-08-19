import { afterEach, describe, expect, jest, test } from "@jest/globals";
import { getPokemonById } from "../../js-foundation/06-promises";
import { http } from "../../plugins";

describe("06-promises.ts file tests integration", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("should return pokemon name", async () => {
    const httpMock = jest.spyOn(http, "get").mockResolvedValue({
      name: "pikachu",
    });
    const pokemonName = await getPokemonById("1");
    expect(pokemonName).toBe("pikachu");
    expect(httpMock).toHaveBeenLastCalledWith(
      "https://pokeapi.co/api/v2/pokemon/1",
    );
  });
  test("should throw an error if http.get fails", async () => {
    jest.spyOn(http, "get").mockRejectedValue(new Error("Pokemon no existe"));
    await expect(getPokemonById("99999")).rejects.toThrow("Pokemon no existe");
  });
});
