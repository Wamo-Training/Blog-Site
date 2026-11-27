import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import usePosts from "../hooks/usePosts";
import useAuth from "../hooks/useAuth";

export default function EditPost() {
  const { id } = useParams();
  const { posts, editPost } = usePosts();
  const { user } = useAuth();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === id);

  const [form, setForm] = useState({
    title: post ? post.title : "",
    content: post ? post.content : "",
  });

  if (!post) return <p className="p-4 text-center">Post not found</p>;
  if (!user || post.author !== user.email) return <p className="p-4 text-center">Not authorized</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      editPost(id, { title: form.title, content: form.content });
      navigate(`/posts/${id}`);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <div className="container-page max-w-md mx-auto py-12 px-6">
        <div className="card">
          <div className="mb-6">
            <h2 className="font-serif text-3xl font-semibold tracking-tight mb-2">Edit post</h2>
            <p className="text-[#787774] text-sm">Make your changes below.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-group">
              <label className="label">Title</label>
              <input
                type="text"
                placeholder="Post title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="form-group">
              <label className="label">Content</label>
              <textarea
                placeholder="Write your post here..."
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="textarea-field"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="btn-primary w-full text-xs font-medium uppercase tracking-wider py-3"
              >
                Save changes
              </button>
              <Link
                to={`/posts/${id}`}
                className="btn-ghost text-xs font-medium uppercase tracking-wider py-3 px-5 hover:text-[#2f3437] hover:border-[#2f3437]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
        <p className="mt-6 text-center text-[#787774] text-sm">
          <Link to="/" className="hover:text-[#111111] transition-colors underline underline-offset-2">
            ← Back to all posts
          </Link>
        </p>
      </div>
    </div>
  );
}
