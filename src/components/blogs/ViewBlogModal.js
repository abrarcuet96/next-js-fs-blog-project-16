"use client";

import Modal from "@/components/ui/Modal";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ViewBlogModal({ blog, onClose }) {
  return (
    <Modal open={Boolean(blog)} title="Blog Details" onClose={onClose}>
      {blog && (
        <div className="space-y-5">
          <div>
            <h3 className="break-words text-base font-semibold text-zinc-900 dark:text-zinc-50">
              {blog.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              By {blog.author?.name ?? "Unknown"} · Created{" "}
              {formatDate(blog.createdAt)}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Tags
            </h4>
            {blog.tags && blog.tags.length > 0 ? (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1.5 text-sm text-zinc-400 dark:text-zinc-500">
                No tags
              </p>
            )}
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Content
            </h4>
            <p className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              {blog.body}
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
}
