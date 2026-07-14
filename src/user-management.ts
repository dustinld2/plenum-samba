import { bearerGet, jsonRequest } from "./http";
import type { SambaSafetyRequestDescriptor } from "./types";

export interface SambaSafetyUserInput {
  firstName?: string;
  lastName?: string;
  email?: string;
  username?: string;
  active?: boolean;
}

export function listUsers(query: { page?: number; size?: number } = {}): SambaSafetyRequestDescriptor {
  return bearerGet("/organization/v1/users", { page: query.page ?? 1, size: query.size ?? 50 });
}

export function searchUsers(body: Record<string, unknown>, query: { page?: number; size?: number } = {}): SambaSafetyRequestDescriptor<Record<string, unknown>> {
  return { ...jsonRequest("POST", "/organization/v1/users/search", body), query: { page: query.page ?? 1, size: query.size ?? 50 } };
}

export function addUser(body: SambaSafetyUserInput): SambaSafetyRequestDescriptor<SambaSafetyUserInput> {
  return jsonRequest("POST", "/organization/v1/users", body);
}

export function updateUser(userId: string, body: SambaSafetyUserInput): SambaSafetyRequestDescriptor<SambaSafetyUserInput> {
  return jsonRequest("PUT", "/organization/v1/users/" + encodeURIComponent(userId), body);
}

export function getUser(userId: string): SambaSafetyRequestDescriptor {
  return bearerGet("/organization/v1/users/" + encodeURIComponent(userId));
}

export function addRolesToUser(userId: string, roles: string[]): SambaSafetyRequestDescriptor<{ roles: string[] }> {
  return jsonRequest("POST", "/organization/v1/users/" + encodeURIComponent(userId) + "/roles", { roles });
}

export function addGroupsToUser(userId: string, groups: string[]): SambaSafetyRequestDescriptor<{ groups: string[] }> {
  return jsonRequest("POST", "/organization/v1/users/" + encodeURIComponent(userId) + "/groups", { groups });
}

