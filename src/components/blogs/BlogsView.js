"use client";

import { useState } from "react";
import BlogsTable from "@/components/blogs/BlogsTable";
import BlogFormModal from "@/components/blogs/BlogFormModal";
import DeleteBlogModal from "@/components/blogs/DeleteBlogModal";
import ViewBlogModal from "@/components/blogs/ViewBlogModal";
import { useBlogs } from "@/hooks/useBlogQueries";

function TableSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="h-14 animate-pulse rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
        />
      ))}
    </div>
  );
}

export default function BlogsView() {
  const { data: blogs, isLoading, isError, error } = useBlogs({ mine: true });
  const [formModal, setFormModal] = useState(null);
  const [viewingBlog, setViewingBlog] = useState(null);
  const [deletingBlog, setDeletingBlog] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Blogs
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Create, edit, and manage your blogs.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormModal({ blog: null })}
          className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Create New
        </button>
      </div>

      {isLoading && <TableSkeleton />}

      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400">
          Failed to load blogs: {error?.message ?? "Unknown error"}
        </div>
      )}

      {!isLoading && !isError && (
        <BlogsTable
          blogs={blogs ?? []}
          onView={(blog) => setViewingBlog(blog)}
          onEdit={(blog) => setFormModal({ blog })}
          onDelete={(blog) => setDeletingBlog(blog)}
        />
      )}

      {formModal !== null && (
        <BlogFormModal
          blog={formModal.blog}
          onClose={() => setFormModal(null)}
        />
      )}

      <ViewBlogModal
        blog={viewingBlog}
        onClose={() => setViewingBlog(null)}
      />

      <DeleteBlogModal
        blog={deletingBlog}
        onClose={() => setDeletingBlog(null)}
      />
    </div>
  );
}
