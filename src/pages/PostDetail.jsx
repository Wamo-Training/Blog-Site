import { useParams, Link, useNavigate } from "react-router";
import usePosts from "../hooks/usePosts";
import useAuth from "../hooks/useAuth";
import CommentProvider from "../context/CommentProvider";
import CommentSection from "../components/comments/CommentSection";

const PostDetail = () => {
  const { id } = useParams();
  const { posts, deletePost } = usePosts();
  const { user } = useAuth();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id == id);

  if (!post) return <p className="p-4 text-center">Post not found</p>;

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      deletePost(id);
      navigate("/");
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <article className="container-page max-w-editorial mx-auto py-12 px-6">
        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-serif font-semibold leading-tight mb-6">
            {post.title}
          </h1>
          <p className="text-[#787774] text-sm">
            {post.createdAt
              ? new Date(post.createdAt).toLocaleDateString(undefined, {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })
              : ""}
          </p>
        </header>

        <div className="prose-sm text-[#2f3437] leading-relaxed mb-12" style={{ lineHeight: "1.8" }}>
          <p className="text-lg mb-6">{post.content}</p>
        </div>

        {user && post.author === user.email && (
          <div className="flex items-center gap-4 mb-12">
            <Link
              to={`/edit-post/${id}`}
              className="btn-ghost text-xs font-medium uppercase tracking-wider py-2 px-5 hover:text-[#2f3437] hover:border-[#2f3437]"
            >
              Edit post
            </Link>
            <button
              onClick={handleDelete}
              className="btn-ghost text-xs font-medium uppercase tracking-wider py-2 px-5 text-[#9f2f2d] hover:bg-[#fdebec] hover:text-[#9f2f2d] hover:border-[#9f2f2d]"
            >
              Delete post
            </button>
          </div>
        )}

        <Link
          to="/"
          className="btn-ghost text-xs font-medium uppercase tracking-wider py-2 px-5 inline-block mb-16"
        >
          ← Back to all posts
        </Link>

        <section>
          <CommentProvider postId={id}>
            <CommentSection />
          </CommentProvider>
        </section>
      </article>
    </div>
  );
};

export default PostDetail;
