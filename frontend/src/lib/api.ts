import type { ContactPayload, Project } from "../types";
import { env } from "./env";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit, timeoutMs = 65000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${env.apiUrl}${path}`, { ...init, signal: controller.signal });
    if (!res.ok) throw new ApiError(res.status, `Request failed with status ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export const getProjects = () => request<Project[]>("/api/projects");

export const sendContact = (payload: ContactPayload) =>
  request<{ success: boolean; detail: string }>("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

// Fire-and-forget call that wakes a sleeping Render backend while the visitor reads the page.
export function wakeBackend(): void {
  request("/api/health", undefined, 65000).catch(() => undefined);
}
