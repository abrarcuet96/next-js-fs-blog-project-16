"use client";

const inputClassName =
  "w-full rounded-lg border bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400";

const normalBorder = "border-zinc-300 dark:border-zinc-700";
const errorBorder =
  "border-red-500 focus:border-red-500 dark:border-red-500 dark:focus:border-red-500";

export default function FormInput({
  label,
  id,
  as = "input",
  type = "text",
  autoComplete,
  placeholder,
  hint,
  error,
  disabled,
  rows = 6,
  className = "",
  ...props
}) {
  const inputId = id ?? props.name;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const isTextarea = as === "textarea";

  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        {label}
      </label>
      {isTextarea ? (
        <textarea
          id={inputId}
          rows={rows}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${inputClassName} resize-y ${error ? errorBorder : normalBorder} ${className}`}
          {...props}
        />
      ) : (
        <input
          id={inputId}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${inputClassName} ${error ? errorBorder : normalBorder} ${className}`}
          {...props}
        />
      )}
      {hint && (
        <p
          id={hintId}
          className="mt-1 text-xs text-zinc-500 dark:text-zinc-400"
        >
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1 text-sm text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
