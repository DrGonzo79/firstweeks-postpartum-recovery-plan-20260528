# CEO Review — Firstweeks

## Challenge the premise
The pain is real, but postpartum healthcare is risk-heavy. A generic AI companion could create liability, false reassurance, or dangerous panic. The only credible path is narrow, clinically supervised, and explicit about escalation.

## Wedge decision
**Keep:** first 21 days postpartum for first-time mothers.
**Reject for MVP:** full parenting app, open community, therapy chatbot, broad pregnancy-to-toddler lifecycle.
**Why:** the risk and urgency are concentrated immediately after discharge; a short window makes activation, outcomes, and pilot ROI easier to prove.

## ICP decision
Start with practices that already own the patient relationship and can configure protocols. Do not start as a pure DTC app fighting CAC, trust, and medical-advice concerns.

## GTM critique
Consumer ads around postpartum anxiety would be expensive and ethically tricky. Provider-assisted distribution is slower but stronger: trust, workflow, and clinical guardrails are built into the channel. Secondary channel: doulas/lactation consultants for non-clinical recovery support, but escalation must point back to the care team.

## Economics critique
The app must avoid requiring nurses to inspect every daily check-in. Gross margin depends on routing most normal check-ins to automated education/reassurance while flagging only meaningful exceptions. Price by active postpartum patient bundle or practice tier, not per-seat.

## Architecture critique
Do not begin with deep EHR integration. Start with secure onboarding links, CSV/PDF exports, and a nurse-review console. EHR can come after pilots prove workflow value.

## AI/model critique
LLMs should summarize, personalize wording, and classify free-text themes under deterministic guardrails. Hard escalation rules for red flags must not be delegated to a generative model. Every urgent path should say: contact your care team / emergency services according to protocol.

## Observability critique
The product needs safety telemetry from day one: missed check-ins, escalation latency, nurse queue backlog, red-flag acknowledgments, false positive/negative review, and patient-reported clarity.

## Failure modes
- False reassurance after a dangerous symptom.
- Alert fatigue for nurses.
- Low daily response after novelty fades.
- Practices perceive it as more work, not less.
- Mothers perceive it as surveillance or robotic medical advice.
- HIPAA/privacy posture is insufficient for provider buyers.

## Improvements applied
- Reframed MVP from DTC AI app to provider-assisted postpartum recovery check-in pilot.
- Added deterministic safety rules and clinical review workflow.
- Added nurse workload metrics and escalation observability.
- Added short 21-day wedge and no-EHR first architecture.
- Added pricing/offer ladder around paid pilots and practice tiers.
