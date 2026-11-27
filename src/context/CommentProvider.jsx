import { useState, useEffect } from "react";
import { CommentContext } from "./CommentContext";
import useAuth from "../hooks/useAuth";
import getComments from "../api/commentsAPI.js";

const CommentProvider = ({ children, postId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    let mounted = true;
    const fetchComments = async () => {
      try {
        const data = await getComments(postId);
        if (mounted) {
          setComments(data);
          setLoading(false);
        }
      } catch (error) {
        if (mounted) {
          setError(error.message);
          setLoading(false);
        }
      }
    };
    if (postId) fetchComments();

    return () => {
      mounted = false;
    };
  }, [postId]);

  const addComment = (text) => {
    if (!user) throw new Error("Login to comment");

    const newComment = {
      id: Date.now().toString(),
      postId,
      name: user.name,
      email: user.email,
      body: text,
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [...prev, newComment]);
  };

  const editComment = (commentId, text) => {
    if (!user) throw new Error("Login to continue");

    const comment = comments.find((c) => c.id === commentId);
    if (!comment) throw new Error("Comment not found");
    if (user.email !== comment.email)
      throw new Error("Not authorized to edit this comment");

    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, body: text } : c)),
    );
  };

  const deleteComment = (commentId) => {
    if (!user) throw new Error("Login to continue");

    const comment = comments.find((c) => c.id === commentId);
    if (!comment) throw new Error("Comment not found");
    if (user.email !== comment.email)
      throw new Error("Not authorized to delete this comment");

    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  const values = {
    comments,
    loading,
    error,
    addComment,
    editComment,
    deleteComment,
  };

  return (
    <CommentContext.Provider value={values}>{children}</CommentContext.Provider>
  );
};

export default CommentProvider;
