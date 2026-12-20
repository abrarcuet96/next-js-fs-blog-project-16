"use client";

import { useEffect, useRef, useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import toast from "react-hot-toast";
import BlogComments from "@/components/blogs/BlogComments";
import { useLikeBlog } from "@/hooks/useBlogQueries";
import { useCurrentUser } from "@/hooks/useCurrentUser";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogCard({ blog }) {
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const contentRef = useRef(null);
  const authorName = blog.author?.name ?? "Unknown";
  const isLiked = blog.is_liked === true;
  const isDisliked = blog.is_liked === false;
  const likeCount = blog.like_count ?? 0;
  const dislikeCount = blog.dislike_count ?? 0;
  const likeMutation = useLikeBlog();
  const { data: user } = useCurrentUser();

  function handleVote(is_liked) {
    if (!user) {
      toast.error("Please log in to like or dislike blogs");
      return;
    }

    likeMutation.mutate({ id: blog.id, is_liked });
  }

  useEffect(() => {
    const element = contentRef.current;
    if (!element || expanded) return;

    function checkOverflow() {
      setCanExpand(element.scrollHeight > element.clientHeight + 1);
    }

    checkOverflow();

    const observer = new ResizeObserver(checkOverflow);
    observer.observe(element);
    return () => observer.disconnect();
  }, [expanded, blog.body]);

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold uppercase text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          {authorName.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {authorName}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {formatDate(blog.createdAt)}
          </p>
        </div>
      </div>

      <h2 className="mt-4 break-words text-base font-semibold text-zinc-900 dark:text-zinc-50">
        {blog.title}
      </h2>

      {blog.tags && blog.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {blog.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <p
        ref={contentRef}
        className={`mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-zinc-700 dark:text-zinc-300 ${
          expanded ? "" : "line-clamp-2"
        }`}
      >
        {blog.body}
      </p>

      {(canExpand || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          {expanded ? "Show Less" : "See More"}
        </button>
      )}

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleVote(true)}
          disabled={likeMutation.isPending}
          aria-pressed={isLiked}
          aria-label={`Like blog, ${likeCount} likes`}
          title={user ? "Like" : "Log in to like"}
          className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
            isLiked
              ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700 dark:border-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600"
              : "border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          }`}
        >
          <ThumbsUp className="h-4 w-4" aria-hidden="true" />
          <span>{likeCount}</span>
        </button>
        <button
          type="button"
          onClick={() => handleVote(false)}
          disabled={likeMutation.isPending}
          aria-pressed={isDisliked}
          aria-label={`Dislike blog, ${dislikeCount} dislikes`}
          title={user ? "Dislike" : "Log in to dislike"}
          className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
            isDisliked
              ? "border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400"
              : "border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          }`}
        >
          <ThumbsDown className="h-4 w-4" aria-hidden="true" />
          <span>{dislikeCount}</span>
        </button>
      </div>

      <BlogComments blog={blog} />
    </article>
  );
}
