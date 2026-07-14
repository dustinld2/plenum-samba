import { bearerGet, jsonRequest } from "./http";
import type { SambaSafetyRequestDescriptor, WebhookSubscriptionInput } from "./types";

export const sambaSafetyWebhookEventTypes = [
  "activitydetail.error",
  "activitydetail.received",
  "activityhistory.received",
  "activityindicator.v2.received",
  "activityindicator.error",
  "activityindicator.received",
  "activitymvr.error",
  "activitymvr.received",
  "intelligentmvr.error",
  "intelligentmvr.received",
  "licensediscovery.error",
  "licensediscovery.received",
  "licensevalidation.error",
  "licensevalidation.received",
  "motorvehiclereport.error",
  "motorvehiclereport.received",
  "transactionalmvr.error",
  "transactionalmvr.received",
  "cdlisreport.v1.received"
] as const;

export function createSubscription(body: WebhookSubscriptionInput): SambaSafetyRequestDescriptor<WebhookSubscriptionInput> {
  return jsonRequest("POST", "/reports/v1/subscriptions", body);
}

export function updateSubscription(subscriptionId: string, body: WebhookSubscriptionInput): SambaSafetyRequestDescriptor<WebhookSubscriptionInput> {
  return jsonRequest("PUT", "/reports/v1/subscriptions/" + encodeURIComponent(subscriptionId), body);
}

export function listSubscriptions(): SambaSafetyRequestDescriptor {
  return bearerGet("/reports/v1/subscriptions");
}

export function getSubscription(subscriptionId: string): SambaSafetyRequestDescriptor {
  return bearerGet("/reports/v1/subscriptions/" + encodeURIComponent(subscriptionId));
}

export function deleteSubscription(subscriptionId: string): SambaSafetyRequestDescriptor {
  return { method: "DELETE", path: "/reports/v1/subscriptions/" + encodeURIComponent(subscriptionId), auth: "bearer" };
}

