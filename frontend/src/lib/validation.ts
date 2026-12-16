import type { ContactPayload } from "../types";

export type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(values: ContactPayload): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = "Enter your name (at least 2 characters).";
  if (!emailPattern.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (subject.length < 3) errors.subject = "Enter a subject (at least 3 characters).";
  if (message.length < 10) errors.message = "Write a message of at least 10 characters.";
  else if (message.length > 2000) errors.message = "Keep your message under 2000 characters.";
  return errors;
}
