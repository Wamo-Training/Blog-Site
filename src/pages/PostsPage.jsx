import { Link } from "react-router";
import usePosts from "../hooks/usePosts";
import useAuth from "../hooks/useAuth";

const PostsPage = () => {
  const { posts, loading, error, deletePost } = usePosts();
  const { user, isAuthenticated } = useAuth();

  if (loading) return <p className="p-4 text-center">Loading posts...</p>;
  if (error) return <p className="p-4 text-center text-red-600">Error: {error}</p>;

  const handleDelete = (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      deletePost(postId);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <section className="pt-20 pb-16 px-6">
        <div className="container-page max-w-editorial mx-auto">
          <div className="mb-8 flex items-center gap-3">
            <span className="tag tag-draft">Blog</span>
            <h1 className="text-4xl md:text-5xl font-serif font-semibold tracking-tight mb-0">
              Read &amp; Write
            </h1>
          </div>
          <p className="text-lg text-[#787774] max-w-2xl leading-relaxed mb-10">
            A minimal space for ideas, stories, and whatever you want to publish.
          </p>

          {!isAuthenticated && (
            <div className="flex items-center gap-3 mb-12">
              <Link
                to="/auth"
                className="btn-primary text-xs font-medium uppercase tracking-wider py-2 px-5"
              >
                Sign in
              </Link>
              <span className="text-xs text-[#787774]">
                or <Link to="/auth">create an account</Link> to start writing
              </span>
            </div>
          )}

          {isAuthenticated && (
            <div className="flex justify-end mb-10">
              <Link
                to="/create-post"
                className="btn-primary text-xs font-medium uppercase tracking-wider py-2 px-5"
              >
                New post
              </Link>
            </div>
          )}

          {posts.length === 0 ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-serif font-semibold mb-4">No posts yet</h2>
              <p className="text-[#787774] max-w-sm mx-auto">
                Be the first to share something. Create a post and publish your thoughts.
              </p>
              {isAuthenticated && (
                <Link
                  to="/create-post"
                  className="mt-6 inline-block btn-primary text-xs font-medium uppercase tracking-wider py-2 px-5"
                >
                  Write your first post
                </Link>
              )}
            </div>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6">
              {posts.map((post) => (
                <li key={post.id} className="card hover:border-[#2f3437]/50 transition-colors group">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/posts/${post.id}`}
                        className="block"
                      >
                        <h2 className="text-2xl md:text-3xl font-serif font-semibold mb-2 group-hover:text-[#111111] transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-[#787774] text-sm leading-relaxed mb-4 line-clamp-2">
                          {post.content}
                        </p>
                      </Link>
                      <div className="flex items-center gap-3 text-xs text-[#787774]">
                        <span>{post.author}</span>
                        <span className="border-l border-[#eaeaea] pl-2">
                          {post.createdAt
                            ? new Date(post.createdAt).toLocaleDateString(
                                undefined,
                                { month: "short", day: "numeric", year: "numeric" },
                              )
                            : ""}
                        </span>
                      </div>
                    </div>
                    {user && post.author === user.email && (
                      <div className="flex items-end gap-2 ml-4 lg:ml-0 lg:flex-shrink-0">
                        <Link
                          to={`/edit-post/${post.id}`}
                          className="btn-ghost text-[10px] px-3 py-2 hover:text-[#2f3437] hover:border-[#2f3437]"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="btn-ghost text-[10px] px-3 py-2 text-[#9f2f2d] hover:bg-[#fdebec] hover:text-[#9f2f2d] hover:border-[#9f2f2d]"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
};

export default PostsPage;
