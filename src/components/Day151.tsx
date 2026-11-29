import { useState, useEffect } from "react";

// Day 151
// Post Details + Comments via useFetch

type User = 1 | 2 | 3;

interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

interface Comment {
    id: number;
    postId: number;
    name: string;
    email: string;
    body: string;
}

const useFetch = <T,>(url: string | null) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(url !== null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (url === null) {
            setData(null);
            setError(null);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        const loadData = async () => {
            setLoading(true);
            setData(null);
            setError(null);

            try {
                const response = await fetch(url, { signal: controller.signal });

                if (!response.ok) {
                    throw new Error("Server responded with error");
                }

                const result: T = await response.json();

                setData(result);
            } catch (err) {
                if (controller.signal.aborted) {
                    return;
                }

                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Unknown error");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadData();

        return () => controller.abort();
    }, [url]);

    return { data, loading, error };
};

const Day151 = () => {
    // User posts
    const [selectedUserId, setSelectedUserId] = useState<User>(1);

    const postsUrl = `https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}`;

    const { data: posts, loading: loadingPosts, error: postsError } = useFetch<Post[]>(postsUrl);

    // Selected post
    const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

    const commentsUrl = selectedPostId ? `https://jsonplaceholder.typicode.com/comments?postId=${selectedPostId}` : null;

    const { data: comments, loading: loadingComments, error: commentsError } = useFetch<Comment[]>(commentsUrl);

    return (
        <div>
            <h1>Post details</h1>
            <section>
                <h2>Select author</h2>
                {[1, 2, 3].map(id =>
                    <button 
                        key={id}
                        onClick={() => {
                                setSelectedUserId(id as User)
                                setSelectedPostId(null)
                            }
                        }
                    >
                        User {id}
                    </button>
                )}
            </section>
            <section>
                <h2>Posts</h2>
                {loadingPosts && (
                    <p>Loading posts...</p>
                )}
                {postsError && (
                    <p>Error for loading posts: {postsError}</p>
                )}
                {posts && (
                    <div>
                        {posts.map(post =>
                            <div key={post.id}>
                                <h3>{post.id}. {post.title}</h3>
                                <p>{post.body}</p>
                                <button 
                                    onClick={() => setSelectedPostId(post.id)}
                                    disabled={selectedPostId === post.id}
                                >
                                    Show post {post.id} comments
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </section>
            {selectedPostId && (
                <div>
                    <p>Selected post: {selectedPostId}</p>
                </div>
            )}
            {selectedPostId && (
                <section>
                    <h2>Comments for post {selectedPostId}</h2>
                    {loadingComments && (
                        <p>Loading comments...</p>
                    )}
                    {commentsError && (
                        <p>Error for loading comments: {commentsError}</p>
                    )}
                    {comments && (
                        <div>
                            {comments.map(comment =>
                                <div key={comment.id}>
                                    <h3>{comment.id}. {comment.name}</h3>
                                    <p>{comment.body}</p>
                                </div>
                            )}
                        </div>
                    )}
                </section>
            )}
        </div>
    );
};

export default Day151;