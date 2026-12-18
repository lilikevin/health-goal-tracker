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

Provide a four-session plan in this order:

1. Push: chest, shoulders, and triceps.
2. Legs: quadriceps, glutes, and hamstrings.
3. Pull: back and biceps.
4. Full-body weak points: upper chest, lats, and shoulders.

Plan three priority compound movements followed by four optional movements per session. Users may substitute equipment only with an alternative serving the same muscle group and movement pattern. Preserve planned sets, reps, and rest; allow reverting to the original equipment; never rewrite completed sets. Use set steppers to add sets or remove incomplete sets only. Add movements through a picker. Remove movements with a two-step confirmation, and disallow removal if any set is completed. Make clear that optional work depends on available time. Describe progressive loading cautiously, with stable form, continuous breathing, and no breath-holding. Do not present a plan as medical advice.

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

Before delivery, verify the five-tab order and Today section order; run every progress acceptance case, including stored zero and explicit deletion; check goal deletion cascades to check-ins, Monday week starts, timezone behavior, blank states, the 12-record cap, and conditional briefing tiles. Test all requested Training and Diet invariants. For remote or multi-user storage, test read/write/update/delete isolation. Inspect generated files and fixtures for personal identifiers and real health values before publishing.
