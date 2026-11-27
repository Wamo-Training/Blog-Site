import { useState } from "react";
import useComments from "../../hooks/useComments";
import useAuth from "../../hooks/useAuth";

const CommentSection = () => {
  const { comments, loading, addComment, editComment, deleteComment } =
    useComments();
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;
    try {
      addComment(text);
      setText("");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditSave = (commentId) => {
    const input = document.getElementById(`edit-input-${commentId}`);
    if (!input) return;
    const newText = input.value.trim();
    if (!newText) return;
    try {
      editComment(commentId, newText);
      setEditId(null);
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="p-4 text-center">Loading Comments...</p>;

  return (
    <div className="mt-8 card">
      <h3 className="font-serif text-2xl font-semibold mb-4">Comments</h3>
      <form onSubmit={handleSubmit} className="space-y-3 mb-6">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          className="textarea-field"
        />
        <button
          type="submit"
          className="btn-primary w-full text-xs font-medium uppercase tracking-wider py-3"
        >
          Comment
        </button>
      </form>
      <ul className="space-y-4">
        {comments.map((c) => (
          <li key={c.id} className="pb-4 border-b border-[#eaeaea] last:border-0">
            {editId === c.id ? (
              <div className="space-y-3">
                <input
                  id={`edit-input-${c.id}`}
                  defaultValue={c.body}
                  className="input-field text-sm"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditSave(c.id)}
                    className="btn-ghost text-xs font-medium uppercase tracking-wider py-2 px-4 hover:text-[#2f3437] hover:border-[#2f3437]"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="btn-ghost text-xs font-medium uppercase tracking-wider py-2 px-4 text-[#787774] hover:text-[#2f3437] hover:border-[#2f3437]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm leading-relaxed">{c.body}</p>
                <p className="text-xs text-[#787774]">By {c.name}</p>
                {c.email === user?.email && (
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => setEditId(c.id)}
                      className="text-xs text-[#111111] hover:text-[#333333] underline underline-offset-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteComment(c.id)}
                      className="text-xs text-[#9f2f2d] hover:text-[#9f2f2d] underline underline-offset-2"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            )}
          </li>
        ))}
        {comments.length === 0 && (
          <p className="text-[#787774] text-sm italic">No comments yet. Be the first to comment!</p>
        )}
      </ul>
    </div>
  );
};

export default CommentSection;
