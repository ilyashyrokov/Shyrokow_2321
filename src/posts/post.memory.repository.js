const posts = [
  { id: '1', title: 'My First Post', content: 'This is the content of my first post.', userId: '1' },
  { id: '2', title: 'Second Post', content: 'This is the second post.', userId: '2' },
  { id: '3', title: 'Alices Post', content: 'Post by Alice.', userId: '3' },
];

const getAll = () => posts;

const getById = (id) => posts.find((post) => post.id === id);

const getByUserId = (userId) => posts.filter((post) => post.userId === userId);

const create = (post) => {
  posts.push(post);
  return post;
};

const update = (id, data) => {
  const post = getById(id);

  if (!post) {
    return null;
  }

  if (data.title !== undefined) {
    post.title = data.title;
  }

  if (data.content !== undefined) {
    post.content = data.content;
  }

  if (data.userId !== undefined) {
    post.userId = data.userId;
  }

  return post;
};

const remove = (id) => {
  const index = posts.findIndex((post) => post.id === id);

  if (index === -1) {
    return null;
  }

  const [deletedPost] = posts.splice(index, 1);

  return deletedPost;
};

const deleteByUserId = (userId) => {
  for (let i = posts.length - 1; i >= 0; i -= 1) {
    if (posts[i].userId === userId) {
      posts.splice(i, 1);
    }
  }
};

export default {
  getAll,
  getById,
  getByUserId,
  create,
  update,
  remove,
  deleteByUserId,
};