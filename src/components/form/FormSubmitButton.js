"use client";

const buttonClassName =
  "w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300";

export default function FormSubmitButton({
  loading = false,
  loadingText = "Submitting...",
  className = "",
  disabled,
  children,
  ...props
}) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className={`${buttonClassName} ${className}`}
      {...props}
    >
      {loading ? loadingText : children}
    </button>
  );
}
