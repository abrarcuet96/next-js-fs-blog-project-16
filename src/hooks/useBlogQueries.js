"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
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
          blogs: data.blogs.map((blog) =>
            blog.id === id ? { ...blog, is_liked } : blog,
          ),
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
