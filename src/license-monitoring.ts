import { bearerGet, jsonRequest } from "./http";
import type { MonitoringLicenseInput, MonitoringPersonInput, SambaSafetyRequestDescriptor } from "./types";

export function listGroups(query: { page?: number; size?: number } = {}): SambaSafetyRequestDescriptor {
  return bearerGet("/organization/v1/groups", { page: query.page ?? 1, size: query.size ?? 50 });
}

export function createGroup(body: { name: string; description?: string }): SambaSafetyRequestDescriptor<typeof body> {
  return jsonRequest("POST", "/organization/v1/groups", body);
}

export function searchPeople(body: Record<string, unknown>, query: { page?: number; size?: number } = {}): SambaSafetyRequestDescriptor<Record<string, unknown>> {
  return { ...jsonRequest("POST", "/organization/v1/people/search", body), query: { page: query.page ?? 1, size: query.size ?? 50 } };
}

export function createPerson(groupId: string, body: MonitoringPersonInput): SambaSafetyRequestDescriptor<MonitoringPersonInput> {
  return jsonRequest("POST", "/organization/v1/groups/" + encodeURIComponent(groupId) + "/people", body);
}

export function updatePerson(personId: string, body: MonitoringPersonInput): SambaSafetyRequestDescriptor<MonitoringPersonInput> {
  return jsonRequest("PUT", "/organization/v1/people/" + encodeURIComponent(personId), body);
}

export function createLicense(personId: string, body: MonitoringLicenseInput): SambaSafetyRequestDescriptor<MonitoringLicenseInput> {
  return jsonRequest("POST", "/organization/v1/people/" + encodeURIComponent(personId) + "/licenses", body);
}

export function getLicenseStatus(licenseId: string): SambaSafetyRequestDescriptor {
  return bearerGet("/organization/v1/licenses/" + encodeURIComponent(licenseId) + "/status");
}

export function setLicenseEnrollment(licenseId: string, enrollmentType: "enrolled" | "unenrolled" | string): SambaSafetyRequestDescriptor<{ enrollmentType: string }> {
  return jsonRequest("PUT", "/monitoring/v1/licenseenrollments/" + encodeURIComponent(licenseId), { enrollmentType });
}

export function placeMvrOrderForLicense(licenseId: string): SambaSafetyRequestDescriptor {
  return { method: "POST", path: "/transactional/v1/licenses/" + encodeURIComponent(licenseId) + "/mvrorders", auth: "bearer" };
}

