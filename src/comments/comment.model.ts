interface CommentModel {
  id: string;
  content: string;
  userId: string;
  postId: string;
}

const createComment = ({ id, content, userId, postId }: CommentModel): CommentModel => ({
  id,
  content,
  userId,
  postId,
});

export default createComment;