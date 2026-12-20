import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Login | Blog",
  description: "Log in to your Blog account.",
};

export default function LoginPage() {
  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Welcome back
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Log in to continue to your dashboard.
        </p>
      </div>
      <LoginForm />
    </>
  );
}
