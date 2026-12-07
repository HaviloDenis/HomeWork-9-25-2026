import express from 'express';
import { createPostRouter } from './transport/routers/post.js';
import { createPostHandler } from './transport/handlers/post.js';
import { createPostRepository } from './repositories/post.js';
import { createPostService } from './services/post.js';
import { createCategoryRouter } from './transport/routers/category.js';
import { createCategoryHandler } from './transport/handlers/category.js';
import { createCategoryRepository } from './repositories/category.js';
import { createCategoryService } from './services/category.js';
import { createUserRepository } from './repositories/user.js';
import { createAuthService } from './services/auth/auth.js';
import { hashPassword, verifyPassword } from './lib/password.js';
import {
  hashRefreshToken,
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken
} from './lib/jwt.js';
import { createAuthHandlers } from './transport/handlers/auth.js';
import { createAuthRouter } from './transport/routers/auth.js';
import { createRefreshSessionRepository } from './repositories/refresh-session.js';
import { createRequireAuth } from './transport/middlewares/require-auth.js';
import { errorHandler } from './transport/middlewares/error-handler.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { db } from './prisma/db.js';

const app = express();

// Ручний DI для Category
const categoryRepository = createCategoryRepository(db);
const categoryService = createCategoryService(categoryRepository);
const categoryHandlers = createCategoryHandler(categoryService);
const categoryRouter = createCategoryRouter(categoryHandlers);

// Ручний DI для Post
const postRepository = createPostRepository(db);
const postService = createPostService(postRepository);
const postHandlers = createPostHandler(postService);
const postRouter = createPostRouter(postHandlers);

// Ручний DI для Auth & RefreshSession
const userRepository = createUserRepository(db);
const refreshSessionRepository = createRefreshSessionRepository(db);
const authService = createAuthService(
  userRepository,
  { hash: hashPassword, verify: verifyPassword },
  { signAccessToken, signRefreshToken },
  { verifyRefreshToken },
  refreshSessionRepository,
  { hash: hashRefreshToken }
);
const authHandlers = createAuthHandlers(authService);
const requireAuth = createRequireAuth(verifyAccessToken);
const authRouter = createAuthRouter(authHandlers, requireAuth);

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
// Middleware
app.use(express.json());
app.use(cookieParser());

// Роути
app.use('/categories', categoryRouter);
app.use('/posts', postRouter);
app.use('/auth', authRouter);

app.use(errorHandler);

const PORT = 8000;
const HOST = 'localhost';

app.listen(PORT, HOST, () => {
  console.log(`Сервер запущен на http://${HOST}:${PORT}`);
});
