interface User {
  id: string;
  name: string;
  email: string;
}

const users: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
  { id: '3', name: 'Alice Johnson', email: 'alice@example.com' },
];

const getAll = (): User[] => users;

const getById = (id: string): User | null => {
  const user = users.find((item) => item.id === id);
  return user ?? null;
};

const create = (user: User): User => {
  users.push(user);
  return user;
};

const update = (id: string, data: { name?: string; email?: string }): User | null => {
  const user = getById(id);

  if (!user) {
    return null;
  }

  if (data.name !== undefined) user.name = data.name;
  if (data.email !== undefined) user.email = data.email;

  return user;
};

const remove = (id: string): User | null => {
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) return null;

  const [deletedUser] = users.splice(index, 1);
  return deletedUser ?? null;
};

const deleteByUserId = (userId: string): void => {
  for (let i = users.length - 1; i >= 0; i -= 1) {
    if (users[i].id === userId) {
      users.splice(i, 1);
    }
  }
};

export default { getAll, getById, create, update, remove, deleteByUserId };