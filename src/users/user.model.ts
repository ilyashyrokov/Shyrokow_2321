interface User {
  id: string;
  name: string;
  email: string;
}

const createUser = ({ id, name, email }: User): User => ({
  id,
  name,
  email,
});

export default createUser;