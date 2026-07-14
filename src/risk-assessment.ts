import { bearerGet, jsonRequest } from "./http";
import type { LicenseVerificationOrderInput, SambaSafetyRequestDescriptor, TransactionalMvrOrderInput } from "./types";

export function listTransactionalMvrOrders(query: { page?: number; size?: number } = {}): SambaSafetyRequestDescriptor {
  return bearerGet("/transactional/v1/mvrorders", { page: query.page ?? 1, size: query.size ?? 50 });
}

export function placeTransactionalMvrOrder(body: TransactionalMvrOrderInput): SambaSafetyRequestDescriptor<TransactionalMvrOrderInput> {
  return jsonRequest("POST", "/transactional/v1/mvrorders", body);
}

export function getTransactionalMvrOrder(orderId: string): SambaSafetyRequestDescriptor {
  return bearerGet("/transactional/v1/mvrorders/" + encodeURIComponent(orderId));
}

export function getMotorVehicleReport(reportId: string): SambaSafetyRequestDescriptor {
  return bearerGet("/reports/v1/motorvehiclereports/" + encodeURIComponent(reportId));
}

export function placeLicenseVerificationOrder(body: LicenseVerificationOrderInput): SambaSafetyRequestDescriptor<LicenseVerificationOrderInput> {
  return jsonRequest("POST", "/orders/v1/licensereports/verifylicense", body);
}

export function getLicenseVerificationOrder(orderId: string): SambaSafetyRequestDescriptor {
  return bearerGet("/orders/v1/licensereports/verifylicense/" + encodeURIComponent(orderId));
}

export function getLicenseVerificationReport(reportId: string): SambaSafetyRequestDescriptor {
  return bearerGet("/reports/v1/licensereports/verifylicense/" + encodeURIComponent(reportId));
}

export function placeCdlisOrder(body: Record<string, unknown>): SambaSafetyRequestDescriptor<Record<string, unknown>> {
  return jsonRequest("POST", "/orders/v1/reports/cdlis", body);
}

