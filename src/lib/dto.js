function toAuthorDTO(author) {
  if (!author) return null;

  if (author._id) {
    return { id: author._id.toString(), name: author.name };
  }

  return { id: author.toString(), name: null };
}

export function toBlogDTO(blog) {
  return {
    id: blog._id.toString(),
    title: blog.title,
    body: blog.body,
    tags: blog.tags,
    is_liked: blog.is_liked ?? true,
    author: toAuthorDTO(blog.author),
    createdAt: blog.createdAt,
    updatedAt: blog.updatedAt,
  };
}
