"use client";

import Modal from "@/components/ui/Modal";
import { useDeleteBlog } from "@/hooks/useBlogQueries";

export default function DeleteBlogModal({ blog, onClose }) {
  const deleteMutation = useDeleteBlog();

  function handleConfirm() {
    deleteMutation.mutate(blog.id, {
      onSuccess: onClose,
    });
  }

  return (
    <Modal
      open={Boolean(blog)}
      title="Delete Blog"
      onClose={onClose}
      className="z-[60]"
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Are you sure you want to delete{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          &ldquo;{blog?.title}&rdquo;
        </span>
        ? This action cannot be undone.
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          disabled={deleteMutation.isPending}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={deleteMutation.isPending}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {deleteMutation.isPending ? "Deleting..." : "Delete"}
        </button>
      </div>
    </Modal>
  );
}
