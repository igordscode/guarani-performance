# Commerce events v1

Status: implementation in review. No payments enabled.

## Implemented browser events
CustomEvent guarani:commerce, detail schemaVersion=1, event, optional allowlisted product and category. Route views: landing_view (padel, gym, combat, academy), product_view. Link intent: offer_select, checkout_click, whatsapp_click. Selector: recommendation_complete. WhatsApp clicks identify only the selected product or vertical; no message text, contact details, questionnaire answers, health information, query strings, storage or outbound transport are included. These events are not aggregated analytics and cannot establish unique visitors or purchases. Modifier clicks and context-menu navigation are not fully covered.

## Future integration gates
Choose consent/attribution policy and provider before adding persistence, UTM handling or advertising SDK. Capture only approved attribution fields, never health or assessment information. Store commerce data separately from athlete data. Approved checkout destination and price are required for online purchases. The approved WhatsApp contact currently opens a prefilled message for a person to review and send; no automated list, follow-up or purchase confirmation is represented.

## Proposed server contract (not implemented)
Purchase: internal ID, offer/product ID, amount in integer PYG, currency, payment provider, unique provider reference, status pending/confirmed/refunded/cancelled/disputed. Entitlement: purchase ID, athlete ID, product ID, status inactive/active/revoked, start/end dates as applicable.
Confirm only from authenticated, verified provider notification (or authorized verified manual reconciliation); validate product, currency, amount and provider reference; idempotent transactional grant; handle refunds/disputes and cancellation according to approved terms. Never grant access from browser redirect or checkout click. purchase_confirmed and onboarding_complete are authoritative server events, not accepted from client telemetry. Recurring access requires an approved subscription policy. Do not place paid materials or sensitive athlete data in public repository.

## Acceptance
Check landing and product views on actual navigation; complete selector and confirm one event with product only; click offer links; verify no storage/network from this component; verify no checkout or WhatsApp link is exposed while disabled; check browser console, typecheck/build, mobile keyboard and accessibility. Actual provider/entitlement tests remain blocked until approved integration.
