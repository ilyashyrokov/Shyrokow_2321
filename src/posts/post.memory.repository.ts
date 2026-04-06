interface Post {
  id: string;
  title: string;
  content: string;
  userId: string;
}

const posts: Post[] = [
  { id: '1', title: 'My First Post', content: 'This is the content of my first post.', userId: '1' },
  { id: '2', title: 'Second Post', content: 'This is the second post.', userId: '2' },
  { id: '3', title: 'Alice\'s Post', content: 'Post by Alice.', userId: '3' },
];

const getAll = (): Post[] => posts;

const getById = (id: string): Post | null => {
  const post = posts.find((post) => post.id === id);
  return post === undefined ? null : post;
};

const getByUserId = (userId: string): Post[] => posts.filter((post) => post.userId === userId);

const create = (post: Post): Post => {
  posts.push(post);
  return post;
};

const update = (id: string, data: { title?: string; content?: string; userId?: string }): Post | null => {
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

const remove = (id: string): Post | null => {
  const index = posts.findIndex((post) => post.id === id);

  if (index === -1) {
    return null;
  }

  const [deletedPost] = posts.splice(index, 1);
  return deletedPost ?? null;
};

const deleteByUserId = (userId: string): void => {
  for (let i = posts.length - 1; i >= 0; i -= 1) {
    if (posts[i].userId === userId) {
      posts.splice(i, 1);
    }
  }
};

export default { getAll, getById, getByUserId, create, update, remove, deleteByUserId };