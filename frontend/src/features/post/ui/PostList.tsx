import type { Post } from "../../../entities/post/model/types";
import { PostCard } from "../../../entities/post/ui/PostCard";

type PostListProps = {
    posts: Post[];
};

export function PostList({ posts }: PostListProps) {
    return (
        <div className="posts">
            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
}
