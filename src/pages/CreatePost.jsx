import { useState } from "react";
import { Link, useNavigate } from "react-router";
import usePosts from "../hooks/usePosts";
import useAuth from "../hooks/useAuth";

export default function CreatePost() {
  const [form, setForm] = useState({ title: "", content: "" });
  const { createPost } = usePosts();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated)
    return <p className="p-4 text-center">Please log in to create a post.</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      createPost({ title: form.title, content: form.content });
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-[1000dvh] flex flex-col">
      <div className="w-1/2 max-w-6xl mx-auto py-12 px-6">
        <div className="card">
          <div className="mb-6">
            <h2 className="font-serif text-3xl font-semibold tracking-tight mb-2">
              New post
            </h2>
            <p className="text-[#787774] text-sm">
              Share something with the world.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-group">
              <label className="label">Title</label>
              <input
                type="text"
                placeholder="What is this post about?"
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
            <button
              type="submit"
              className="btn-primary w-full text-xs font-medium uppercase tracking-wider py-3"
            >
              Publish
            </button>
          </form>
        </div>
        <p className="mt-6 text-center text-[#787774] text-sm">
          <Link
            to="/"
            className="hover:text-[#111111] transition-colors underline underline-offset-2"
          >
            ← Back to all posts
          </Link>
        </p>
      </div>
    </div>
  );
}
