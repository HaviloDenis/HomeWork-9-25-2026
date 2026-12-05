import { Link, useParams } from "react-router";
import { useGetPostByIdQuery } from "../../entities/post/api/postApi";
import { PostCard } from "../../entities/post/ui/PostCard";

export function PostPage() {
    const { id } = useParams();
    const postId = Number(id);
    const isValidId = Number.isInteger(postId) && postId > 0;
    const { data: post, isLoading, isError } = useGetPostByIdQuery(postId, {
        skip: !isValidId
    });

    if (!isValidId) {
        return (
            <section>
                <p>Invalid post id</p>
                <p>
                    <Link to="/posts">Back to posts</Link>
                </p>
            </section>
        );
    }

    return (
        <section>
            {isLoading && <p>Loading post...</p>}
            {isError && <p>Failed to load post</p>}
            {!isLoading && !isError && post && <PostCard post={post} />}
            <p>
                <Link to="/posts">Back to posts</Link>
            </p>
        </section>
    );
}
