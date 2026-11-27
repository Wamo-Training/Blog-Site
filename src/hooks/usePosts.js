import { useContext } from "react";
import { BlogContext } from "../context/BlogContext";

export default function usePosts() {
  const context = useContext(BlogContext);

  if (!context) throw new Error("usePosts must be used within a BlogProvider");

  return context;
}
