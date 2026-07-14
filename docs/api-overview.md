# SambaSafety API Overview

Source: `docs/sambasafety-postman-collection.json`, Postman collection v2.1, 108 requests.

This document is an inventory and integration reading guide. It does not authorize live calls and does not include credentials.

## Auth Flow

SambaSafety uses OAuth-style bearer tokens obtained with API key/client credentials.

- Obtain token: `POST {{baseUrl}}/oauth2/v1/token`
- Auth type: Basic auth with `clientId` as username and `clientSecret` as password
- Body: `application/x-www-form-urlencoded`
- Fields: `grant_type=client_credentials`, `scope=API`
- Success shape: `{ token_type: "Bearer", expires_in: 3600, access_token: "...", scope: "API" }`
- Revoke token: `POST {{baseUrl}}/oauth2/v1/revoke`
- Revoke body: `token=<access token>`

Most operational requests use `Authorization: Bearer {{bearerToken}}`.

## Base URLs and Environments

Most requests use `{{baseUrl}}`. The collection also includes direct demo URLs for CDLIS v1:

- `https://api-demo.sambasafety.io/orders/v1/reports/cdlis`
- `https://api-demo.sambasafety.io/orders/v1/reports/cdlis/:orderId`

Open implementation question: confirm SEC's production or demo environment, account credentials, and whether all CDLIS routes should move behind `{{baseUrl}}` before implementation.

## Capability Inventory

### Authentication

| Capability | Method | Path | Notes |
| --- | --- | --- | --- |
| Obtain a token | POST | `/oauth2/v1/token` | Basic auth, client credentials grant, scope `API`. |
| Revoke a token | POST | `/oauth2/v1/revoke` | Form body with token to revoke. |

### Risk Assessment

Risk Assessment contains one-time order/report workflows. These are the most relevant first for Drive's MVR backfill.

#### Transactional MVR

| Capability | Method | Path | Shape |
| --- | --- | --- | --- |
| List all orders | GET | `/transactional/v1/mvrorders?page=1&size=50` | Paged order list. |
| Place an order | POST | `/transactional/v1/mvrorders` | Driver identity, license, purpose, product/subtype, billing fields. |
| Check order status | GET | `/transactional/v1/mvrorders/:orderId` | Order status and report linkage when ready. |
| Get a report | GET | `/reports/v1/motorvehiclereports/:reportId` | MVR payload; examples include v3 and v2-style report shapes. |

Example order body from collection:

```json
{
  "licenseState": "CO",
  "licenseNumber": "000000000",
  "birthDate": "1980-01-01",
  "firstName": "Chris",
  "lastName": "Bacon",
  "middleName": "P",
  "gender": "F",
  "ssn": "8987",
  "stateAccessCode": "abcd9",
  "originationId": "999888765",
  "billCode": "note - value that will populate on billing details",
  "billReference": "note-value that will populate on billing details",
  "productId": "DL",
  "subType": "7Y",
  "host": "ONLINE",
  "purpose": "EMPLOYMENT",
  "customFields": [{ "name": "regions", "value": "northeast, northwest" }]
}
```

Example create response: `{ "orderId": "a9effbb3-4178-f6e9-08a7-e9520c4620d7" }`.

Report examples include fields such as `mvrId`, `controlNumber`, `mvrDateTime`, `mvrScoring`, `mvrOrder.person`, `mvrOrder.license`, driver identity, license data, and violation/history sections depending on report version.

#### Intelligent MVR

- List orders: `GET /orders/v1/mvrreports/intelligent?page=1&size=50&startOrderDate=...&endOrderDate=...`
- Place order: `POST /orders/v1/mvrreports/intelligent`
- Check status: `GET /orders/v1/mvrreports/intelligent/:orderId`
- Get report: `GET /reports/v1/mvrreports/intelligent/:reportId`

#### Activity MVR

- List orders: `GET /orders/v1/mvrreports/activity?page=1&size=50&startOrderDate=...&endOrderDate=...`
- Place quote order: `POST /orders/v1/mvrreports/activityquote`
- Place order: `POST /orders/v1/mvrreports/activity`
- Check status: `GET /orders/v1/mvrreports/activity/:orderId`
- Get report: `GET /reports/v1/mvrreports/activity/:reportId`

#### Activity Reports

The collection includes Activity Indicator v1/v2, Activity History, and Activity Detail:

- `/orders/v2/activityreports/indicator`
- `/orders/v1/activityreports/indicator`
- `/orders/v1/activityreports/indicatorquote`
- `/orders/v1/activityreports/history`
- `/orders/v1/activityreports/detail`
- `/orders/v1/activityreports/detailquote`
- report paths under `/reports/v1` or `/reports/v2` depending on product.

#### License Verification and Discovery

| Product | Main order path | Report path | Notes |
| --- | --- | --- | --- |
| License Verification | `/orders/v1/licensereports/verifylicense` | `/reports/v1/licensereports/verifylicense/:reportId` | Verifies a known license. |
| License Discovery | `/orders/v1/licensereports/verifydriver` | `/reports/v1/licensereports/verifydriver/:reportId` | Finds/validates driver license information. |
| License Number Search | `/orders/v1/licensenumbersearch` | Order response only in collection excerpt. | Searches for license numbers. |
| License History Discovery | `/organization/v1/licenses/history` | `/reports/v1/licensehistory/:orderId` | License history workflow. |
| CDLIS v1 | `/orders/v1/reports/cdlis` | order status path in demo URL | Uses direct demo URL examples in the collection. |

License Verification order example fields: `purpose`, `licenseCategory`, `birthDate`, `firstName`, `lastName`, `licenseNumber`, `licenseState`, `middleName`, `suffix`, `billCode`, `billReference`.

### License Monitoring

License Monitoring contains durable organization entities and continuous monitoring workflows.

#### Groups

- List, create, read, update, delete groups under `/organization/v1/groups`.
- Move a person to a group: `PUT /organization/v1/groups/:groupId/people/:personId`.

#### People

- Search people: `POST /organization/v1/people/search?page=1&size=50`.
- People in a group: `GET /organization/v1/groups/:groupId/people?page=1&size=50`.
- Create person: `POST /organization/v1/groups/:groupId/people`.
- Read/update person: `GET|PUT /organization/v1/people/:personId`.

Create person example fields: `lastName`, `firstName`, `middleName`, `suffix`, `birthDate`, `customPersonId`, `ssn`, `email`, `jobTitle`, `startDate`, `billCode`.

#### People Activity Data

- Add activity data: `POST /organization/v1/people/:personId/activity`.
- Search activity data: `POST /organization/v1/people/activity/search?page=1&size=50`.
- Get/update activity data: `GET|PUT /organization/v1/people/activity/:activityId`.
- Attach document: `POST /organization/v1/people/activity/:activityId/document`.

#### Custom Fields

- Read custom fields for person: `GET /organization/v1/people/:personId/customfields`.
- Set custom fields: `PATCH /organization/v1/people/:personId/customfields`.

#### Licenses

- Search licenses: `POST /organization/v1/licenses/search?page=1&size=50`.
- Licenses for a person: `GET /organization/v1/people/:personId/licenses`.
- Create license: `POST /organization/v1/people/:personId/licenses`.
- Read/update license: `GET|PUT /organization/v1/licenses/:licenseId`.
- License status: `GET /organization/v1/licenses/:licenseId/status`.

Create license example fields: `licenseNumber`, `licenseState`, `CDL`, `requestorCode`, `licenseZipCode`, `licenseGender`, `licenseCountryCode`.

#### Enrollments

- Search enrollments: `POST /monitoring/v1/licenseenrollments/search?page=1&size=50`.
- Enrollments for group/person/license.
- Set enrollment: `PUT /monitoring/v1/licenseenrollments/:licenseId` with `{ "enrollmentType": "enrolled" }`.

#### Monitoring MVRs

- All orders for a license: `GET /transactional/v1/licenses/:licenseId/mvrorders?page=1&size=50`.
- All MVRs for a person: `GET /reports/v1/people/:personId/motorvehiclereports`.
- Place order for a license: `POST /transactional/v1/licenses/:licenseId/mvrorders`.
- Check order status and get report use the same transactional MVR endpoints.

### Webhooks

Webhook event samples include POST callbacks to `{{callbackUrl}}/webhook` for activity detail/history/indicator, activity MVR, intelligent MVR, license discovery, license validation, license status, license history, motor vehicle report, transactional MVR, and CDLIS report events.

Subscription management:

| Capability | Method | Path |
| --- | --- | --- |
| Create subscription | POST | `/reports/v1/subscriptions` |
| Update subscription | PUT | `/reports/v1/subscriptions/:subscriptionId` |
| Read subscription | GET | `/reports/v1/subscriptions/{{subscriptionId}}` |
| List all subscriptions | GET | `/reports/v1/subscriptions` |
| Delete subscription | DELETE | `/reports/v1/subscriptions/:subscriptionId` |

Create subscription body includes `url`, optional `filter`, and `eventTypes` such as `transactionalmvr.received`, `transactionalmvr.error`, `motorvehiclereport.received`, `licensevalidation.received`, and `cdlisreport.v1.received`.

### User Management

User management supports users, roles, and groups:

- User CRUD: `/organization/v1/users` and `/organization/v1/users/:userId`.
- Search/list users: `POST /organization/v1/users/search?page=1&size=50`, `GET /organization/v1/users?page=1&size=50`.
- User roles: add/get/remove at `/organization/v1/users/:userId/roles`.
- User groups: add/get/remove at `/organization/v1/users/:userId/groups`.

## Integration Notes

- Any API response containing MVR data should be considered sensitive PII and handled like Drive evidence: private storage, permission-checked access, audit events, and no public URLs.
- Order/report workflows need durable local records so Drive can retry status checks and preserve audit history.
- Webhook payload validation and signature/auth expectations are not obvious from the exported collection and need confirmation before implementation.

