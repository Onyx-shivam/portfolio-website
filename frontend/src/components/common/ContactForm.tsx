import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { sendContact } from "../../lib/api";
import { env } from "../../lib/env";
import { validateContact } from "../../lib/validation";
import type { FieldErrors } from "../../lib/validation";
import type { ContactPayload } from "../../types";

const empty: ContactPayload = { name: "", email: "", subject: "", message: "", website: "" };
type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-lg border border-line bg-ink-800 px-3.5 py-2.5 text-sm text-fog placeholder:text-mist/60 focus:border-azure";

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (status !== "sending") return setSlow(false);
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof FieldErrors]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      await sendContact({
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setStatus("success");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  };

  const field = (name: keyof FieldErrors, label: string, props: { type?: string; multiline?: boolean; placeholder: string }) => {
    const id = `contact-${name}`;
    const error = errors[name];
    const shared = {
      id,
      name,
      value: values[name],
      onChange,
      placeholder: props.placeholder,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${id}-error` : undefined,
      className: inputClass,
    };
    return (
      <div>
        <label htmlFor={id} className="mb-1.5 block text-sm text-fog">
          {label}
        </label>
        {props.multiline ? (
          <textarea {...shared} rows={5} maxLength={2000} />
        ) : (
          <input {...shared} type={props.type ?? "text"} />
        )}
        {error && (
          <p id={`${id}-error`} className="mt-1.5 text-sm text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {field("name", "Name", { placeholder: "Your name" })}
        {field("email", "Email", { type: "email", placeholder: "name@company.com" })}
      </div>
      {field("subject", "Subject", { placeholder: "What is this about?" })}
      {field("message", "Message", { multiline: true, placeholder: "Write your message" })}

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-lg bg-azure px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-70"
        >
          {status === "sending" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {status === "sending" ? "Sending..." : "Send message"}
        </button>

        <div aria-live="polite" className="text-sm">
          {slow && status === "sending" && (
            <p className="text-mist">The server is waking up. This can take up to a minute.</p>
          )}
          {status === "success" && (
            <p role="status" className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="size-4" aria-hidden="true" /> Message sent. Thank you, I'll reply soon.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="flex items-start gap-2 text-red-400">
              <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                Couldn't send your message. Try again
                {env.email ? (
                  <>
                    {" "}or email me at <a className="underline" href={`mailto:${env.email}`}>{env.email}</a>
                  </>
                ) : null}
                .
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
