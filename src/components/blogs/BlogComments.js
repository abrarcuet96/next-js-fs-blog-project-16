"use client";

import { useState } from "react";
import Link from "next/link";
import { useAddBlogComment } from "@/hooks/useBlogQueries";
import { useCurrentUser } from "@/hooks/useCurrentUser";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogComments({ blog }) {
  const comments = blog.comments ?? [];
  const [showAll, setShowAll] = useState(false);
  const [commentBody, setCommentBody] = useState("");
  const { data: user, isLoading: userLoading } = useCurrentUser();
  const addComment = useAddBlogComment();

  const latestComment = comments[comments.length - 1];
  const hiddenCount = Math.max(comments.length - 1, 0);
  const visibleComments = showAll || !latestComment ? comments : [latestComment];

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = commentBody.trim();
    if (!trimmed) return;

    try {
      await addComment.mutateAsync({ id: blog.id, comment_body: trimmed });
      setCommentBody("");
    } catch {
      // Error toast is handled by the mutation hook.
    }
  }

  return (
    <section className="mt-3 border-t border-zinc-200 pt-3 dark:border-zinc-800">
      {comments.length > 0 && (
        <div className="space-y-2">
          {!showAll && hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="text-xs font-medium text-zinc-500 underline underline-offset-2 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {hiddenCount === 1
                ? "There is 1 more comment"
                : `There are ${hiddenCount} more comments`}
            </button>
          )}

          {showAll && hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="text-xs font-medium text-zinc-500 underline underline-offset-2 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Show latest only
            </button>
          )}

          {visibleComments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {comment.comment_writer?.name ?? "Unknown"}
                </p>
                {comment.createdAt && (
                  <p className="shrink-0 text-[11px] text-zinc-400 dark:text-zinc-500">
                    {formatDate(comment.createdAt)}
                  </p>
                )}
              </div>
              <p className="mt-0.5 whitespace-pre-wrap break-words text-sm leading-5 text-zinc-700 dark:text-zinc-300">
                {comment.comment_body}
              </p>
            </div>
          ))}
        </div>
      )}

      {user ? (
        <form onSubmit={handleSubmit} className="mt-3 flex items-start gap-2">
          <textarea
            value={commentBody}
            onChange={(event) => setCommentBody(event.target.value)}
            placeholder="Write a comment..."
            rows={1}
            maxLength={1000}
            disabled={addComment.isPending}
            className="min-h-9 flex-1 resize-none rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <button
            type="submit"
            disabled={addComment.isPending || !commentBody.trim()}
            className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {addComment.isPending ? "Posting..." : "Post"}
          </button>
        </form>
      ) : !userLoading ? (
        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
          <Link
            href="/login"
            className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            Log in
          </Link>{" "}
          to leave a comment.
        </p>
      ) : null}
    </section>
  );
}
