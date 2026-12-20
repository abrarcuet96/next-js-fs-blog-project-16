"use client";

import BlogCard from "@/components/blogs/BlogCard";
import { useBlogs } from "@/hooks/useBlogQueries";

function CardSkeleton() {
  return (
    <div className="h-44 animate-pulse rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900" />
  );
}

export default function HomeBlogs() {
  const { data: blogs, isLoading, isError, error } = useBlogs();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <CardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400">
        Failed to load blogs: {error?.message ?? "Unknown error"}
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-zinc-200 bg-white px-4 py-10 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        No blogs published yet. Check back soon.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}
