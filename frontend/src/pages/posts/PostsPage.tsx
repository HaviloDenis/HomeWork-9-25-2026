import { useGetPostsQuery } from "../../entities/post/api/postApi";
import { PostList } from "../../features/post/ui/PostList";

export function PostsPage() {
    const { data: posts = [], isLoading, isError } = useGetPostsQuery();

    return (
        <section>
            <h1>Forum Posts</h1>
            <p>first react project</p>
            {isLoading && <p>Loading posts...</p>}
            {isError && <p>Failed to load posts</p>}
            {!isLoading && !isError && (
                posts.length > 0
                    ? <PostList posts={posts} />
                    : <p>No posts found</p>
            )}
        </section>
    );
}
