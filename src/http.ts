import type { SambaSafetyClientConfig, SambaSafetyRequestDescriptor } from "./types";

export function buildUrl(config: SambaSafetyClientConfig, request: SambaSafetyRequestDescriptor): string {
  const base = config.baseUrl.replace(/\/$/, "");
  const url = new URL(base + request.path);
  for (const [key, value] of Object.entries(request.query ?? {})) {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

export function jsonRequest<TBody>(method: "POST" | "PUT" | "PATCH", path: string, body: TBody): SambaSafetyRequestDescriptor<TBody> {
  return {
    method,
    path,
    body,
    auth: "bearer",
    contentType: "application/json"
  };
}

export function bearerGet(path: string, query?: SambaSafetyRequestDescriptor["query"]): SambaSafetyRequestDescriptor {
  return {
    method: "GET",
    path,
    query,
    auth: "bearer"
  };
}
