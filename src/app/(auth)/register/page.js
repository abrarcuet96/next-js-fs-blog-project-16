import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Register | Blog",
  description: "Create a new Blog account.",
};

export default function RegisterPage() {
  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Create an account
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Register to write and interact with blogs.
        </p>
      </div>
      <RegisterForm />
    </>
  );
}
