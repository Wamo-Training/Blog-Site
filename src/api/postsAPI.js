export async function getPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("An unexpected error has occured while fetching Posts");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`Failed to fetch posts: ${error.message}`, { cause: error });
  }
}
