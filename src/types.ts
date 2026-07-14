export type SambaSafetyHttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface SambaSafetyRequestDescriptor<TBody = unknown> {
  method: SambaSafetyHttpMethod;
  path: string;
  body?: TBody;
  query?: Record<string, string | number | boolean | undefined>;
  auth: "basic" | "bearer" | "none";
  contentType?: "application/json" | "application/x-www-form-urlencoded" | "multipart/form-data";
}

export interface SambaSafetyClientConfig {
  baseUrl: string;
  clientId?: string;
  clientSecret?: string;
}

export interface SambaSafetyTokenResponse {
  token_type: "Bearer" | string;
  expires_in: number;
  access_token: string;
  scope?: string;
}

export interface SambaSafetyOrderCreatedResponse {
  orderId: string;
}

export interface TransactionalMvrOrderInput {
  licenseState: string;
  licenseNumber: string;
  birthDate: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  gender?: string;
  ssn?: string;
  stateAccessCode?: string;
  originationId?: string;
  billCode?: string;
  billReference?: string;
  productId?: string;
  subType?: string;
  host?: string;
  purpose: "EMPLOYMENT" | "INSURANCE" | string;
  customFields?: Array<{ name: string; value: string }>;
}

export interface LicenseVerificationOrderInput {
  purpose: string;
  licenseCategory: string;
  birthDate: string;
  firstName: string;
  lastName: string;
  licenseNumber: string;
  licenseState: string;
  middleName?: string;
  suffix?: string;
  billCode?: string;
  billReference?: string;
}

export interface MonitoringPersonInput {
  lastName: string;
  firstName: string;
  middleName?: string;
  suffix?: string;
  birthDate?: string;
  customPersonId?: string;
  ssn?: string;
  email?: string;
  jobTitle?: string;
  startDate?: string;
  billCode?: string;
}

export interface MonitoringLicenseInput {
  licenseNumber: string;
  licenseState: string;
  CDL?: boolean;
  requestorCode?: string;
  licenseZipCode?: string;
  licenseGender?: string;
  licenseCountryCode?: string;
}

export interface WebhookSubscriptionInput {
  url: string;
  filter?: string;
  eventTypes: string[];
}

