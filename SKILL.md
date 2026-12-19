---
name: health-goal-tracker
description: Plan, build, or update a privacy-conscious health-goal tracking app or dashboard with Today, Training, Medical, Diet, and Emotion Practice tabs, including check-ins, training plans, meal tracking, and medical-information templates.
---

# Health Goal Tracker

Plan or build an adaptable tracker from the product requirements below. Treat health information as sensitive. Start with blank user-owned records and generic field templates; never infer or reuse another person's health data, source code, database rows, names, clinician details, or real measurements.

## Establish scope and storage

1. Default to one profile on one device, with no account or remote sync. State this boundary in the interface. For explicitly requested multi-user or remote storage, follow the isolation requirements in [`references/schema.md`](references/schema.md) and [`references/actions.md`](references/actions.md).
2. Use this tab order: **Today**, **Training**, **Medical**, **Diet**, **Emotion Practice**.
3. Read the schema and action references before implementing data models or writes. Read [`references/sleep-methodology.md`](references/sleep-methodology.md) only when sleep integrations or recovery metrics are in scope.
4. Store dates as calendar dates, use Monday-start weeks, and keep timezone configurable. `Asia/Hong_Kong` is the reference default, not a required locale.
5. Collect only information required for the requested functionality. A working blank template must not require health details.

## Today

Keep sections in this order: daily briefing; today dashboard; yesterday recap; quick check-in; goals; recent check-ins. Show the latest 12 check-ins, newest first. Display missing values as not logged, not zero. A recorded `0` is a real value; use the explicit delete operation to remove a check-in. Apply progress rules and acceptance cases from the schema.

Render briefing recommendations as separate bullets. Show recovery tiles only for supplied fields. Keep HRV trend with the recovery note. Present available weather condition, temperature range, rain chance, and suitability together; show an indoor alternative only when conditions are marked unsuitable.

## Training

Show weekly strength-session and Zone 2 progress with one marker per weekday from Monday through Sunday. Never populate measured progress without user-supplied data.

Let users define a fully customizable weekly schedule: number of sessions, order and labels (for example Push/Legs/Pull/Full Body), movements per session, and per-movement sets, reps, and rest. Do not impose a fixed split or number of sessions. Users define target weak muscle groups and/or movements, optionally with priority and rationale. Schedule generation should place those priorities early or add appropriate focused work (including a full-body weak-point session when suitable), while respecting user constraints and avoiding arbitrary volume increases.

Offer an optional conversational AI planning workflow. With user-provided availability/time, equipment, goals, weak points, and progress, the AI may draft or propose adjustments; show the complete proposed changes and rationale, and apply no schedule change until the user explicitly confirms. Do not infer missing preferences or present generated programming as medical advice.

Let each user create and maintain their own available-equipment inventory. Accept user-defined equipment names in Chinese and/or English, optional searchable aliases, and optional user-attached images; do not require a photo. The inventory is user-owned and must not be pre-populated with a specific equipment list. AI schedule proposals may use only that user’s saved inventory and other user-provided constraints; for each movement, offer alternatives from the same inventory that serve the same target muscle group and movement pattern. Preserve planned sets, reps, and rest when substituting equipment and allow reverting to the original. Generic equipment examples are placeholders only, never a fixed branch, brand, model, or machine list. Use set steppers to add sets or remove incomplete sets only; add movements through a picker; require two-step confirmation to remove a movement and disallow removal if any set is completed.

For each workout, record each set's planned and actual weight and reps, completion status, and completion time; preserve dated history and support backfilling a past session and reviewing progress. Do not silently overwrite completed records. Completing a set may automatically start a rest countdown using that set's configured rest; allow editing rest seconds and pausing/stopping the timer. Also provide a separate total-session elapsed timer. Describe progressive loading cautiously, with stable form, continuous breathing, and no breath-holding.

## Medical

Keep this tab display-only and state: **“This tab is for information display only, not diagnosis.”** Organize user-entered information into three sections: outpatient findings and treatment; checkup findings; and long-term follow-up. Provide a checkup status and follow-up field, one-page summary, newest-first expandable timeline, findings, comparison, and clinician-question views when in scope.

Use blank templates and user-entered fields only. Do not invent histories, findings, results, measurements, clinicians, appointments, treatment details, or questions. Examples must use generic placeholders, never actual case information. Any synthetic reference range must be explicitly labelled as a synthetic example and not a clinical recommendation.

## Diet

Allow selecting a calendar date to inspect meal details, daily totals, and comparison with user-defined targets. Every meal addition, edit, or removal must recalculate and synchronize protein and calorie check-ins for that date; do not leave stale totals. Follow the meal operation and consistency rules in the references.

Estimate nutrition using a serving-first approach. When a reliable gram weight and source density are available, calculate grams × nutrient density, preserve source attribution, and label the result as an estimate. Do not fabricate missing values. Represent sodium as a range and use its midpoint when aggregating totals. Do not provide personal or preset nutrition targets.

## Emotion Practice

Include one starter and eight additional cards. Each card has a neutral fictional situation, a practice, and optionally a verbatim script; users may edit or remove example language. Include seven learning cards based on Nonviolent Communication concepts attributed to Marshall Rosenberg: expressing/empathising formulas, four distinctions, jackal-language rewrite, listening blocks, four steps for anger, “must” to “choose”, and three elements of gratitude. Do not frame these as therapy or crisis support.

## Privacy, safety, and validation

Keep personal data in the user-chosen storage destination, minimize collection, provide edit/delete controls, and avoid health details in analytics, URLs, logs, public examples, or repository fixtures. Do not commit secrets or user records or copy a live app's source/database. Local-only storage is not protection against other users of the same device profile or device backups.

Medical content must not diagnose, prescribe treatment, or replace a clinician. For urgent symptoms, direct users to local emergency services or qualified care.

Before delivery, verify the five-tab order and Today section order; run every progress acceptance case, including stored zero and explicit deletion; check goal deletion cascades to check-ins, Monday week starts, timezone behavior, blank states, the 12-record cap, and conditional briefing tiles. Test customizable schedule and weakness prioritization, explicit AI proposal confirmation, per-set history/backfill, rest and elapsed timers, user-defined bilingual equipment inventory, optional image attachments, inventory-based AI proposals and movement alternatives, and all Diet invariants. For remote or multi-user storage, test read/write/update/delete isolation. Inspect generated files and fixtures for personal identifiers and real health values before publishing.
