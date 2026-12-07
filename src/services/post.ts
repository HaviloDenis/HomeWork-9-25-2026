import type { PostRepository } from "../domain/post/repository.js";
import { ConflictError, NotFoundError } from "../shared/error.js";
import type { CreatePostInput, PostService } from "./post/post.types.js";

export function createPostService(repository: PostRepository): PostService {
    return {
        getPosts(categoryName?: string, categoryId?: number, take?: number) {
            return repository.getAll(categoryName, categoryId, take);
        },
        async getPostById(id: number) {
            const post = await repository.getById(id);
            if (!post) throw new NotFoundError("Post");
            return post;
        },
        async createPost(input: CreatePostInput) {
            const title = input.title.trim();
            const posts = await repository.getAll();
            const duplicate = posts.some(
                (post) => post.title.toLowerCase() === title.toLowerCase()
            );
            if (duplicate) {
                throw new ConflictError("Post");
            }
            return repository.createPost({
                title,
                content: input.content.trim(),
                categoryId: input.categoryId,
                authorId: input.authorId
            });
        }
    };
}
