import { useContext } from "react";
import { CommentContext } from "../context/CommentContext";

export default function useComments() {
  const context = useContext(CommentContext);

  if (!context)
    throw new Error("useComment must be used within a CommentProvider");

  return context;
}
