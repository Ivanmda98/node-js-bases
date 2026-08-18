// const getAgePlugin = require('get-age');
// import getAge from "get-age";

export interface GetAge {
  birthdate: string;
}

export const getAge = (birthdate: string): number => {
  if (!birthdate) throw new Error("birthdate is required");

  // return getAgePlugin(birthdate);
  return new Date().getFullYear() - new Date(birthdate).getFullYear();
};
