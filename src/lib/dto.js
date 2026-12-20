function toAuthorDTO(author) {
  if (!author) return null;

  if (author._id) {
    return { id: author._id.toString(), name: author.name };
  }

  return { id: author.toString(), name: null };
}

function toCommentDTO(comment) {
  return {
    id: comment._id.toString(),
    comment_body: comment.comment_body,
    comment_writer: toAuthorDTO(comment.comment_writer),
    createdAt: comment.createdAt,
  };
}

function hasReaction(userIds, viewerId) {
  if (!viewerId) return false;
  return userIds.some((userId) => userId.toString() === viewerId);
}

export function toBlogDTO(blog, viewerId = null) {
  const likedBy = blog.liked_by ?? [];
  const dislikedBy = blog.disliked_by ?? [];
  const viewer = viewerId ? viewerId.toString() : null;

  let is_liked = null;
  if (viewer) {
    if (hasReaction(likedBy, viewer)) is_liked = true;
    else if (hasReaction(dislikedBy, viewer)) is_liked = false;
  }

  return {
    id: blog._id.toString(),
    title: blog.title,
    body: blog.body,
    tags: blog.tags,
    is_liked,
    like_count: likedBy.length,
    dislike_count: dislikedBy.length,
    author: toAuthorDTO(blog.author),
    comments: (blog.comments ?? []).map(toCommentDTO),
    createdAt: blog.createdAt,
    updatedAt: blog.updatedAt,
  };
}
