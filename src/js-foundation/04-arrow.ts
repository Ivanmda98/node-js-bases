export interface User {
  id: string;
  name: string;
}

export interface Callback {
  (error?: string, user?: User): void;
}

const users: User[] = [
  {
    id: "1",
    name: "John Doe",
  },
  {
    id: "2",
    name: "Jane Doe",
  },
];

export const getUserById = (id: string, callback: Callback) => {
  const user = users.find((user) => user.id === id);

  user ? callback(undefined, user) : callback(`User not found with id ${id}`);
};
