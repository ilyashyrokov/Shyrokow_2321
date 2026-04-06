// src/users/user.memory.repository.js

const users = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
  { id: '3', name: 'Alice Johnson', email: 'alice@example.com' },
];

const getAll = () => users;
const getById = (id) => users.find((user) => user.id === id);
const create = (user) => {
  users.push(user);
  return user;
};
const update = (id, data) => {
  const user = getById(id);
  if (!user) return null;

  if (data.name !== undefined) user.name = data.name;
  if (data.email !== undefined) user.email = data.email;
  return user;
};
const remove = (id) => {
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) return null;

  const [deletedUser] = users.splice(index, 1);
  return deletedUser;
};

export default { getAll, getById, create, update, remove };