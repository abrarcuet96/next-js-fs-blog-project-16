"use client";

import Link from "next/link";
import { useAuthForm } from "@/hooks/useAuthForm";
import { loginSchema } from "@/lib/validations/auth";
import Form from "@/components/form/Form";
import FormInput from "@/components/form/FormInput";
import FormError from "@/components/form/FormError";
import FormSubmitButton from "@/components/form/FormSubmitButton";

export default function LoginForm() {
  const {
    register,
    formState: { errors, isSubmitting },
    onSubmit,
    formError,
  } = useAuthForm({
    schema: loginSchema,
    endpoint: "/api/auth/login",
    defaultValues: { email: "", password: "" },
  });

  return (
    <Form onSubmit={onSubmit}>
      <FormInput
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        disabled={isSubmitting}
        {...register("email")}
      />

      <FormInput
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="••••••••"
        error={errors.password?.message}
        disabled={isSubmitting}
        {...register("password")}
      />

      <FormError message={formError} />

      <FormSubmitButton loading={isSubmitting} loadingText="Logging in...">
        Log in
      </FormSubmitButton>

      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
        >
          Register
        </Link>
      </p>
    </Form>
  );
}
