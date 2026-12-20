"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Form from "@/components/form/Form";
import FormInput from "@/components/form/FormInput";
import FormSubmitButton from "@/components/form/FormSubmitButton";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { blogFormSchema } from "@/lib/validations/blog";
import { useCreateBlog, useUpdateBlog } from "@/hooks/useBlogQueries";

function getDefaults(blog) {
  return {
    title: blog?.title ?? "",
    body: blog?.body ?? "",
    tags: blog?.tags?.join(", ") ?? "",
  };
}

function applyFieldErrors(errors, setError) {
  if (!errors || typeof errors !== "object") return;

  for (const [field, messages] of Object.entries(errors)) {
    if (Array.isArray(messages) && messages.length > 0) {
      setError(field, { type: "server", message: messages[0] });
    }
  }
}

export default function BlogFormModal({ blog, onClose }) {
  const [pendingValues, setPendingValues] = useState(null);
  const createMutation = useCreateBlog();
  const updateMutation = useUpdateBlog();
  const mutation = blog ? updateMutation : createMutation;
  const isEdit = Boolean(blog);

  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(blogFormSchema),
    defaultValues: getDefaults(blog),
  });

  function runMutation(values) {
    mutation.mutate(isEdit ? { id: blog.id, data: values } : values, {
      onSuccess: () => {
        setPendingValues(null);
        onClose();
      },
      onError: (error) => {
        applyFieldErrors(error.errors, setError);
        setPendingValues(null);
      },
    });
  }

  function handleValid(values) {
    if (isEdit) {
      setPendingValues(values);
      return;
    }
    runMutation(values);
  }

  function handleDismiss() {
    if (pendingValues) {
      setPendingValues(null);
      return;
    }
    onClose();
  }

  return (
    <>
      <Modal
        title={isEdit ? "Edit Blog" : "Create New Blog"}
        onClose={handleDismiss}
      >
        <Form onSubmit={handleSubmit(handleValid)}>
          <FormInput
            label="Title"
            id="blog-title"
            placeholder="Enter blog title"
            error={formState.errors.title?.message}
            {...register("title")}
          />
          <FormInput
            as="textarea"
            label="Body"
            id="blog-body"
            rows={8}
            placeholder="Write your blog content..."
            error={formState.errors.body?.message}
            {...register("body")}
          />
          <FormInput
            label="Tags"
            id="blog-tags"
            placeholder="next.js, react, mongodb"
            hint="Comma separated. Leave empty for no tags."
            error={formState.errors.tags?.message}
            {...register("tags")}
          />
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleDismiss}
              disabled={mutation.isPending}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <FormSubmitButton
              loading={mutation.isPending}
              loadingText={isEdit ? "Saving..." : "Creating..."}
              className="w-auto px-4 py-2"
            >
              {isEdit ? "Save Changes" : "Create Blog"}
            </FormSubmitButton>
          </div>
        </Form>
      </Modal>

      <ConfirmDialog
        open={isEdit && Boolean(pendingValues)}
        title="Confirm update"
        message={`Save your changes to "${blog?.title}"?`}
        confirmLabel="Save Changes"
        loading={mutation.isPending}
        onConfirm={() => runMutation(pendingValues)}
        onCancel={() => setPendingValues(null)}
      />
    </>
  );
}
