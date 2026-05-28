# Architecture — Firstweeks

## Principles
- Safety before cleverness.
- Minimal EHR dependency until pilots prove value.
- Clear audit trail for every escalation.
- Human-readable summaries, not black-box triage.

## System components
1. **Patient mobile web app / PWA**: onboarding, daily check-ins, recovery timeline, education cards.
2. **Practice console**: patient roster, nurse queue, escalation review, protocol settings, exports.
3. **Rules engine**: deterministic checks for red-flag symptoms, missed check-ins, and risk-tag modifiers.
4. **AI summarization service**: turns free text and structured answers into concise, non-diagnostic summaries.
5. **Notification service**: SMS/email/push reminders and escalation acknowledgments.
6. **Analytics/observability**: adoption, response rates, escalation latency, false-positive reviews.

## Suggested stack
- Frontend: Next.js or Remix PWA, TypeScript, Tailwind.
- Backend: FastAPI or Node/Express with typed API contracts.
- Database: Postgres with row-level tenant boundaries.
- Queue: Redis/BullMQ or Cloud Tasks for reminders and escalation jobs.
- Auth: magic links for patients, SSO/passwordless for practice staff.
- AI: OpenAI/Azure OpenAI or Anthropic for summaries, wrapped behind safety prompts and PHI controls.
- Hosting: HIPAA-eligible cloud services with BAA before real patient data.

## AI/model strategy
- Use deterministic red-flag rules for fever, heavy bleeding, severe pain, incision concerns, severe mood symptoms, and self-harm language.
- Use an LLM to normalize free text into nurse-friendly notes and patient-friendly education snippets.
- Store model inputs/outputs for audit, but apply retention limits and PHI minimization.
- Never let model output suppress a rule-based escalation.

## Security and compliance
- HIPAA-ready architecture before pilots with real patient data.
- Encryption at rest and in transit.
- Tenant isolation by practice.
- Role-based access controls.
- Audit log for profile changes, check-in access, escalation status changes, and exports.
- Consent and emergency disclaimers at onboarding.

## Observability
- Check-in completion by day postpartum.
- Flag rate by protocol and patient segment.
- Nurse queue age and SLA misses.
- Escalation outcome distribution.
- Model summary edit rate by nurses.
- Patient clarity score after guidance.
