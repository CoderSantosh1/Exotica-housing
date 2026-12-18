import type { ReactNode } from "react";

/**
 * Label + control + message for one form field.
 * Pass the control as children and spread fieldProps(id, …) on it so screen readers
 * hear the error / hint that belongs to it.
 */
export default function Field({
  id,
  label,
  error,
  ok,
  hint,
  optional,
  prefix,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  ok?: boolean;
  hint?: ReactNode;
  optional?: boolean;
  /** text shown inside the field before the input, e.g. "+91" */
  prefix?: string;
  className?: string;
  children: ReactNode;
}) {
  const state = error ? "field--err" : ok ? "field--ok" : "";
  return (
    <div className={`field ${state} ${className}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
      <div className="field__ctrl">
        {prefix && <span className="field__prefix" aria-hidden="true">{prefix}</span>}
        {children}
        <span className="field__tick" aria-hidden="true" />
      </div>
      {error ? (
        <span className="field__err" id={`${id}-err`}>{error}</span>
      ) : hint ? (
        <span className="field__hint" id={`${id}-hint`}>{hint}</span>
      ) : null}
    </div>
  );
}

/** aria wiring for the control inside <Field>. */
export function fieldProps(id: string, error?: string, hint?: boolean) {
  return {
    id,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": error ? `${id}-err` : hint ? `${id}-hint` : undefined,
  };
}
