"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

function applyServerErrors(result, setError, setFormError) {
  const fieldErrors = Object.entries(result.errors ?? {}).filter(
    ([, messages]) => Array.isArray(messages) && messages.length > 0,
  );

  if (fieldErrors.length === 0) {
    setFormError(result.message ?? "Something went wrong.");
    return;
  }

  setFormError(null);

  for (const [field, messages] of fieldErrors) {
    setError(field, { type: "server", message: messages[0] });
  }
}

export function useAuthForm({ schema, endpoint, defaultValues = {} }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [formError, setFormError] = useState(null);

  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  });

  async function onSubmit(data) {
    setFormError(null);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        applyServerErrors(result, setError, setFormError);
        return;
      }

      queryClient.setQueryData(["currentUser"], result.data.user);
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      router.push("/dashboard");
      router.refresh();
    } catch {
      setFormError("Network error. Please try again.");
    }
  }

  return {
    register,
    formState,
    onSubmit: handleSubmit(onSubmit),
    formError,
  };
}
