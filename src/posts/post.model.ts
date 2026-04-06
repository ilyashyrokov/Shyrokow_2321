interface Post {
  id: string;
  title: string;
  content: string;
  userId: string;
}

const createPost = ({ id, title, content, userId }: Post): Post => ({
  id,
  title,
  content,
  userId,
});

export default createPost;