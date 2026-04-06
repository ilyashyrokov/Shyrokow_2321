import express, { Application } from 'express';
import userRouter from './users/user.router.js';
import postRouter from './posts/post.router.js';
import commentRouter from './comments/comment.router.js';

const app: Application = express();

app.use(express.json());

app.use('/users', userRouter);
app.use('/posts', postRouter);
app.use('/comments', commentRouter);

export default app;


// ```bash
// curl -X GET http://localhost:4000/users
// ```

// ```bash
// curl -X POST http://localhost:4000/users -H "Content-Type: application/json" -d '{"name": "New User", "email": "newuser@example.com"}'
// ```

// ```bash
// curl -X GET http://localhost:4000/users/1/posts
// ```

// ```bash
// curl -X PUT http://localhost:4000/posts/1 -H "Content-Type: application/json" -d '{"title": "Updated Post Title", "content": "Updated content for the post."}'
// ```

// ```bash
// curl -X DELETE http://localhost:4000/comments/1
// ```
