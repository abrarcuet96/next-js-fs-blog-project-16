"use client";

import Link from "next/link";
import { useAuthForm } from "@/hooks/useAuthForm";
import { registerSchema } from "@/lib/validations/auth";
import Form from "@/components/form/Form";
import FormInput from "@/components/form/FormInput";
import FormError from "@/components/form/FormError";
import FormSubmitButton from "@/components/form/FormSubmitButton";

export default function RegisterForm() {
  const {
    register,
    formState: { errors, isSubmitting },
    onSubmit,
    formError,
  } = useAuthForm({
    schema: registerSchema,
    endpoint: "/api/auth/register",
    defaultValues: { name: "", email: "", password: "" },
  });

  return (
    <Form onSubmit={onSubmit}>
      <FormInput
        label="Name"
        type="text"
        autoComplete="name"
        placeholder="John Doe"
        error={errors.name?.message}
        disabled={isSubmitting}
        {...register("name")}
      />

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
        autoComplete="new-password"
        placeholder="At least 8 characters"
        hint="Must contain at least one letter and one number."
        error={errors.password?.message}
        disabled={isSubmitting}
        {...register("password")}
      />

      <FormError message={formError} />

      <FormSubmitButton
        loading={isSubmitting}
        loadingText="Creating account..."
      >
        Create account
      </FormSubmitButton>

      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
        >
          Log in
        </Link>
      </p>
    </Form>
  );
}
