# Drive by Plenum Integration Notes

This document maps SambaSafety capabilities to Drive by Plenum's FMCSA driver compliance workflows.

## First Consumer

Drive by Plenum is the first planned consumer. The immediate production need is Southeast Connections (SEC), where the roster import exposed hundreds of drivers with unknown MVR obtained dates.

## Initial Slice: Transactional MVR

SambaSafety Transactional MVR should become the first implemented integration slice.

Drive mapping:

- Place Transactional MVR order from a Drive driver profile or batch job.
- Store SambaSafety order id and report id in Drive operational records once schema is extended.
- On completed report retrieval, populate or update `mvrObtainedOn` for the driver.
- Parse violations into Drive's existing MVR review/grading engine.
- Create compliance events for order placed, status checked, report received, grading generated, and reviewer signoff.
- Store any MVR document or raw report artifact with the same private-storage discipline as Drive evidence files.

Current Drive fields impacted:

- `Driver.motorVehicleRecord.obtainedOn`
- MVR review records and violations
- Evidence metadata, if a report document is retained
- Compliance events
- Work Queue items for unknown MVR data and review tasks

## Continuous Monitoring Roadmap

SambaSafety License Monitoring and Webhooks map to a later continuous-monitoring roadmap:

- Groups can map to client, terminal, or monitoring cohort setup after product decisions.
- People can map to Drive drivers or monitored roster profiles.
- Licenses can map to driver license/CDL data.
- Enrollments can represent active license monitoring.
- Webhooks can trigger Drive updates when MVR, license status, activity, or CDLIS events are received.

This is not the first slice. Start with Transactional MVR backfill so Drive can solve the SEC unknown-MVR population without committing to always-on monitoring behavior too early.

## License Verification and CDLIS

Future use cases:

- License Verification can improve license validity data and reduce manual entry.
- CDLIS can support future CDL-specific requirement data where applicable.
- License Discovery may help when roster data lacks complete license details.

Drive must keep FMCSA baseline, client policy profile, and driver scope semantics separate. SambaSafety data enriches the record; it should not silently override Drive's compliance model without events and review status.

## Open Questions

- SEC SambaSafety account credentials and environment: demo vs production, base URL, scopes, and account-level permissions.
- Pricing model: per-pull Transactional MVR vs monitoring enrollment pricing.
- Whether SEC already has monitoring groups/people/licenses in SambaSafety.
- Required state access codes, purpose values, product ids, and subtype choices for SEC MVR pulls.
- PII handling requirements for MVR payloads and report artifacts.
- Whether SambaSafety webhook callbacks include validation signatures or require IP allowlisting/basic auth.
- How long raw report payloads and generated evidence files should be retained.

## Privacy and Storage Discipline

MVR data is sensitive. Treat MVR reports and related artifacts like Drive evidence:

- Never expose public report URLs.
- Store files only in private object/blob storage.
- Store metadata and audit events in the operational database.
- Use short-lived signed URLs after permission checks.
- Do not put violation details in SMS/email bodies.
- Do not commit request/response examples containing real driver data.

