import type { Request, Response } from "express";
import type { PostService } from "../../services/post/post.types.js";
import type { ErrorResponse } from "../dto/post/errors.js";
import type { CreatePostRequest } from "../dto/post/requests.js";
import type { PostResponse } from "../dto/post/responses.js";
import {
    BadRequestError,
    ConflictError,
    InvalidDataError,
    NotFoundError,
} from "../../shared/error.js";

export interface PostHandlers {
    getPosts(
        req: Request,
        res: Response<PostResponse[] | ErrorResponse>
    ): Promise<void>;

    getPostById(
        req: Request,
        res: Response<PostResponse | ErrorResponse>
    ): Promise<void>;

    createPost(
        req: Request<{}, {}, CreatePostRequest>,
        res: Response<PostResponse | ErrorResponse>
    ): Promise<void>;
}

export function createPostHandler(postService: PostService): PostHandlers {
    return {
        async getPosts(req, res) {
            const { take, category, categoryId } = req.query;

            let takeNumber: number | undefined = undefined;
            if (take !== undefined) {
                takeNumber = Number(take);
                if (!Number.isInteger(takeNumber) || takeNumber <= 0) {
                    throw new BadRequestError("take must be a positive integer");
                }
            }

            let categoryIdNumber: number | undefined = undefined;
            if (categoryId !== undefined) {
                categoryIdNumber = Number(categoryId);
                if (!Number.isInteger(categoryIdNumber) || categoryIdNumber <= 0) {
                    throw new BadRequestError("categoryId must be a positive integer");
                }
            }

            const categoryName = typeof category === "string" ? category : undefined;

            const posts = await postService.getPosts(
                categoryName,
                categoryIdNumber,
                takeNumber
            );
            res.status(200).json(posts);
        },

        async getPostById(req, res) {
            const postId = Number(req.params.id);

            if (!Number.isInteger(postId) || postId <= 0) {
                throw new BadRequestError("id must be a positive integer");
            }

            const post = await postService.getPostById(postId);

            if (!post) {
                throw new NotFoundError("Post");
            }

            res.status(200).json(post);
        },

        async createPost(req, res) {
            const body = req.body;

            if (body === null || typeof body !== "object" || Array.isArray(body)) {
                throw new InvalidDataError("Post");
            }

            const { title, content, categoryId, authorId } = body;

            if (
                typeof title !== "string" || title.trim().length === 0 ||
                typeof content !== "string" || content.trim().length === 0 ||
                typeof categoryId !== "number" || !Number.isInteger(categoryId) || categoryId <= 0 ||
                typeof authorId !== "number" || !Number.isInteger(authorId) || authorId <= 0
            ) {
                throw new InvalidDataError("Post");
            }

            const post = await postService.createPost({
                title,
                content,
                categoryId,
                authorId
            });

            if (!post) {
                throw new ConflictError("Post");
            }

            res.status(201).json(post);
        }
    };
}
