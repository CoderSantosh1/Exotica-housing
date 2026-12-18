"use client";

import { useCallback, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { checkField, normalizePhone, type CareerValues } from "@/lib/validation";
import type { CareerField, FieldErrors } from "@/lib/types";

/** Reads every field the rules know about straight from the form elements. */
function readForm(form: HTMLFormElement): Partial<CareerValues> {
  const el = (n: string) => form.elements.namedItem(n) as HTMLInputElement | null;
  const file = el("resume")?.files?.[0];
  return {
    name: el("name")?.value ?? "",
    phone: normalizePhone(el("phone")?.value ?? ""),
    email: el("email")?.value ?? "",
    message: (form.elements.namedItem("message") as HTMLTextAreaElement | null)?.value ?? "",
    agreement: Boolean(el("agreement")?.checked),
    resume: file ? { name: file.name, size: file.size } : null,
  };
}

/**
 * Live validation for a form:
 * - a field is checked when the visitor leaves it (blur),
 * - after that it is re-checked while they type, so the error clears as soon as it is fixed,
 * - on submit every field is checked and the first wrong one gets focus.
 */
export function useLiveValidation<K extends CareerField>(fields: readonly K[]) {
  const [errors, setErrors] = useState<FieldErrors<K>>({});
  const [ok, setOk] = useState<Partial<Record<K, boolean>>>({});
  const touched = useRef(new Set<K>());

  const isField = useCallback((n: string): n is K => (fields as readonly string[]).includes(n), [fields]);

  const check = useCallback(
    (form: HTMLFormElement, field: K) => {
      const err = checkField(field, readForm(form));
      setErrors((prev) => ({ ...prev, [field]: err }));
      setOk((prev) => ({ ...prev, [field]: !err }));
    },
    []
  );

  const onBlur = useCallback(
    (e: FocusEvent<HTMLFormElement>) => {
      const t = e.target as unknown as HTMLInputElement;
      if (!isField(t.name) || t.type === "checkbox" || t.type === "file") return;
      if (!t.value && !touched.current.has(t.name)) return; // don't nag on an untouched empty field
      touched.current.add(t.name);
      check(e.currentTarget, t.name);
    },
    [check, isField]
  );

  const onChange = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      const t = e.target as unknown as HTMLInputElement;
      if (!isField(t.name)) return;
      if (t.type === "checkbox" || t.type === "file") touched.current.add(t.name);
      if (touched.current.has(t.name)) check(e.currentTarget, t.name);
    },
    [check, isField]
  );

  /** Checks everything; returns true when the form can be sent. */
  const validateAll = useCallback(
    (form: HTMLFormElement) => {
      const values = readForm(form);
      const next: FieldErrors<K> = {};
      const nextOk: Partial<Record<K, boolean>> = {};
      for (const f of fields) {
        touched.current.add(f);
        const err = checkField(f, values);
        if (err) next[f] = err;
        nextOk[f] = !err;
      }
      setErrors(next);
      setOk(nextOk);
      const first = fields.find((f) => next[f]);
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return !first;
    },
    [fields]
  );

  /** Errors sent back by the server (same messages). */
  const setServerErrors = useCallback((e: FieldErrors<K>) => setErrors((prev) => ({ ...prev, ...e })), []);

  const reset = useCallback(() => {
    touched.current.clear();
    setErrors({});
    setOk({});
  }, []);

  return { errors, ok, onBlur, onChange, validateAll, setServerErrors, reset };
}
