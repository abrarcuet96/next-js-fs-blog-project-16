async function handleResponse(response) {
  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    const error = new Error(
      result?.message || "Request failed. Please try again.",
    );
    error.errors = result?.errors;
    throw error;
  }

  return result.data;
}

export async function fetchBlogs({ mine = false } = {}) {
  const query = mine ? "?mine=true" : "";
  const response = await fetch(`/api/blogs${query}`);
  return handleResponse(response);
}

export async function createBlog(payload) {
  const response = await fetch("/api/blogs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function updateBlog(id, payload) {
  const response = await fetch(`/api/blogs/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function updateBlogLike(id, is_liked) {
  const response = await fetch(`/api/blogs/${id}/like`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ is_liked }),
  });
  return handleResponse(response);
}

export async function addBlogComment(id, comment_body) {
  const response = await fetch(`/api/blogs/${id}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comment_body }),
  });
  return handleResponse(response);
}

export async function deleteBlog(id) {
  const response = await fetch(`/api/blogs/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
