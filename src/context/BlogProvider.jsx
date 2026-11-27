import { useState, useEffect } from "react";
import { getPosts } from "../api/postsAPI";
import useAuth from "../hooks/useAuth";
import { BlogContext } from "./BlogContext";

const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const fetchPosts = async () => {
      try {
        const data = await getPosts();
        if (!data) {
          throw new Error("No posts were fetched. Please try again later.");
        }
        if (mounted) {
          setPosts(data);
          setLoading(false);
        }
      } catch (error) {
        if (mounted) {
          setError(error.message);
          setLoading(false);
        }
      }
    };
    fetchPosts();

    return () => {
      mounted = false;
    };
  }, []);

  const { user } = useAuth();

  const createPost = ({ title, content }) => {
    if (!user) throw new Error("Login to create a new post");

    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      author: user.email,
      createdAt: new Date().toISOString(),
    };

    setPosts((prev) => [...prev, newPost]);
  };

  const editPost = (postId, { title, content }) => {
    if (!user) throw new Error("Login to continue");

    const post = posts.find((p) => p.id === postId);
    if (!post) throw new Error("Post not found");

    if (post.author !== user.email)
      throw new Error("Not authorized to edit this post");

    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, title, content } : p)),
    );
  };

  const deletePost = (postId) => {
    if (!user) throw new Error("Login to continue");

    const post = posts.find((p) => p.id === postId);
    if (!post) throw new Error("Post not found");

    if (post.author !== user.email)
      throw new Error("Not authorized to delete this post");

    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const values = {
    posts,
    loading,
    error,
    createPost,
    editPost,
    deletePost,
  };

  return <BlogContext.Provider value={values}>{children}</BlogContext.Provider>;
};

export default BlogProvider;
