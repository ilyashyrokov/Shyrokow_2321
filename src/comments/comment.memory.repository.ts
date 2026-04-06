interface Comment {
  id: string;
  content: string;
  userId: string;
  postId: string;
}

const comments: Comment[] = [
  { id: '1', content: 'Great post, John!', userId: '2', postId: '1' },
  { id: '2', content: 'Nice post!', userId: '3', postId: '1' },
  { id: '3', content: 'I agree with you, Alice.', userId: '1', postId: '3' },
];

const getAll = (): Comment[] => comments;

const getById = (id: string): Comment | null => {
  const comment = comments.find((item) => item.id === id);
  return comment ?? null;
};

const getByUserId = (userId: string): Comment[] => comments.filter((comment) => comment.userId === userId);

const getByPostId = (postId: string): Comment[] => comments.filter((comment) => comment.postId === postId);

const create = (comment: Comment): Comment => {
  comments.push(comment);
  return comment;
};

const update = (id: string, data: { content?: string; userId?: string; postId?: string }): Comment | null => {
  const comment = getById(id);

  if (!comment) {
    return null;
  }

  if (data.content !== undefined) {
    comment.content = data.content;
  }

  if (data.userId !== undefined) {
    comment.userId = data.userId;
  }

  if (data.postId !== undefined) {
    comment.postId = data.postId;
  }

  return comment;
};

const remove = (id: string): Comment | null => {
  const index = comments.findIndex((comment) => comment.id === id);

  if (index === -1) {
    return null;
  }

  const [deletedComment] = comments.splice(index, 1);
  return deletedComment ?? null;
};

const deleteByUserId = (userId: string): void => {
  for (let i = comments.length - 1; i >= 0; i -= 1) {
    if (comments[i].userId === userId) {
      comments.splice(i, 1);
    }
  }
};

const deleteByPostId = (postId: string): void => {
  for (let i = comments.length - 1; i >= 0; i -= 1) {
    if (comments[i].postId === postId) {
      comments.splice(i, 1);
    }
  }
};

export default { getAll, getById, getByUserId, getByPostId, create, update, remove, deleteByUserId, deleteByPostId };