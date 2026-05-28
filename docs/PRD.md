# PRD — Firstweeks

## Problem
The standard postpartum follow-up cadence leaves a dangerous and emotionally intense gap between hospital discharge and the six-week visit. First-time mothers lack context for what is normal, what should be watched, and what needs care-team attention.

## Jobs To Be Done
- When I notice a symptom, help me understand whether it fits expected recovery or needs attention.
- When I am overwhelmed, ask the right few questions so I do not have to explain everything from scratch.
- When something is concerning, help me contact the right person with a concise summary.
- When I see my clinician, give us a clean timeline of symptoms, feeding, pain, sleep, and mood.

## Users
1. **Mother:** first-time postpartum patient, days 0–21.
2. **Nurse/reviewer:** practice staff monitoring escalations.
3. **Practice admin:** configures protocols and views adoption/outcomes.

## MVP scope
- Profile onboarding: delivery type, discharge date, C-section/vaginal, feeding method, known risks, medication reminders, baseline mood screen, preferred contact path.
- Daily adaptive check-in: pain, bleeding, incision/perineal recovery, fever/infection signs, feeding, hydration, sleep, mood, support level, free-text notes.
- Red-flag routing: deterministic escalation rules with practice-configurable thresholds.
- Recovery timeline: patient view of day-by-day progress and education.
- Nurse queue: prioritized flags, summaries, acknowledgments, resolution notes.
- Visit summary: exportable PDF/CSV for two-week or six-week follow-up.

## Out of scope for MVP
- Diagnosing conditions.
- Peer community.
- Medication prescribing.
- Full EHR integration.
- Insurance claims processing.
- Autonomous mental-health therapy.

## Success metrics
- ≥65% daily check-in completion through day 14.
- ≥80% of flagged cases reviewed within practice SLA.
- ≥30% reduction in ambiguous nurse-line calls per enrolled patient cohort.
- ≥70% of mothers report "I knew what to do next" after using the app.
- 3 paid pilots converted to annual subscriptions.

## Data model
- Practice(id, name, escalation_policy, branding, contacts)
- Patient(id, practice_id, postpartum_day, delivery_profile, feeding_profile, risk_tags, consent_status)
- CheckIn(id, patient_id, submitted_at, structured_answers, free_text, risk_score, flags)
- Escalation(id, check_in_id, severity, reason_codes, assigned_to, status, resolved_at)
- EducationCard(id, trigger, content, medical_review_status)
- Summary(id, patient_id, period, generated_text, clinician_notes)

## AI behavior
LLM assists with empathetic wording, free-text summarization, and visit-summary drafting. Safety classification uses deterministic rules first, with model output as secondary context. No diagnosis language.
