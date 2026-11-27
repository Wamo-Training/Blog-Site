export default async function getComments(postId) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
      { cache: "no-store" },
    );
    if (!response.ok) {
      throw new Error(
        "An unexpected error has occured while fetching comments.",
      );
    }

    const data = await response.json();

    return data;
  } catch (error) {
    throw new Error(`Failed to fetch comments: ${error.message}`, {
      cause: error,
    });
  }
}
