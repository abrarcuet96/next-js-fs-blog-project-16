"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  addBlogComment,
  createBlog,
  deleteBlog,
  fetchBlogs,
  updateBlog,
  updateBlogLike,
} from "@/lib/api/blogs";

export function useBlogs({ mine = false } = {}) {
  return useQuery({
    queryKey: ["blogs", { mine }],
    queryFn: () => fetchBlogs({ mine }),
    select: (data) => data.blogs,
  });
}

export function useCreateBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      toast.success("Blog created successfully");
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}

export function useUpdateBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateBlog(id, data),
    onSuccess: () => {
      toast.success("Blog updated successfully");
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}

export function useLikeBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, is_liked }) => updateBlogLike(id, is_liked),
    onMutate: async ({ id, is_liked }) => {
      await queryClient.cancelQueries({ queryKey: ["blogs"] });

      const previous = queryClient.getQueriesData({ queryKey: ["blogs"] });

      queryClient.setQueriesData({ queryKey: ["blogs"] }, (data) => {
        if (!data?.blogs) return data;
        return {
          ...data,
          blogs: data.blogs.map((blog) => {
            if (blog.id !== id) return blog;

            let like_count = blog.like_count ?? 0;
            let dislike_count = blog.dislike_count ?? 0;

            if (blog.is_liked === true) like_count = Math.max(like_count - 1, 0);
            if (blog.is_liked === false) {
              dislike_count = Math.max(dislike_count - 1, 0);
            }

            if (is_liked) like_count += 1;
            else dislike_count += 1;

            return { ...blog, is_liked, like_count, dislike_count };
          }),
        };
      });

      return { previous };
    },
    onError: (error, _variables, context) => {
      context?.previous?.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
      toast.error(error.message);
    },
    onSuccess: (_data, variables) => {
      toast.success(variables.is_liked ? "Blog liked" : "Blog disliked");
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
}

export function useAddBlogComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, comment_body }) => addBlogComment(id, comment_body),
    onSuccess: () => {
      toast.success("Comment added");
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}

export function useDeleteBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      toast.success("Blog deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}
