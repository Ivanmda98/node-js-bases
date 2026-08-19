import { getAge, getUUID } from "./plugins";

import { emailTemplate } from "./js-foundation/01-template";

// import { getUserById } from "./js-foundation/03-callbacks";
import { getUserById } from "./js-foundation/04-arrow";

import { buildMakePerson } from "./js-foundation/05-factory";
import { getPokemonById } from "./js-foundation/06-promises";

// getPokemonById("4")
//   .then((pokemon) => console.log({ pokemon }))
//   .catch((err) => console.log(err))
//   .finally(() => console.log("Finalmente"));

// token de acceso
// Publicas

// ! Referencia a la función factory y uso

const makePerson = buildMakePerson({ getUUID, getAge });

const obj = { name: "John", birthdate: "1985-10-21" };

const john = makePerson(obj);

// console.log({ john });
