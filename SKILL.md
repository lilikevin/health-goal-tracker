---
name: health-goal-tracker
description: Build or adapt a personal health-goal tracker with Today, Training, Medical, and Emotion Practice tabs, daily check-ins, briefings, and privacy-safe templates. Use when planning, implementing, or modifying a health-goal tracking app or dashboard.
---

# Health goal tracker

Build an adaptable health-goal tracker using the product structure below. Treat all health information as sensitive. Start with empty user-owned data and generic field templates. Never infer or reuse another person's health data, source code, database rows, names, locations, clinician details, or real measurements.

## Start with the user's context

1. Use single-user, local-only storage as the default: one profile, no account, no remote sync. State this boundary in the app. If the user asks for multiple users or remote storage, implement the isolation requirements in [`references/schema.md`](references/schema.md) and [`references/actions.md`](references/actions.md).
2. Preserve the primary tabs **Today**, **Training**, **Medical**, **Emotion Practice**, and add a **Diet** tab for date-based meal review and nutrition check-ins.
3. Use the schemas and operations in [`references/schema.md`](references/schema.md) and [`references/actions.md`](references/actions.md).
4. Store dates as calendar dates and interpret week boundaries as Monday. For the reference design, use `Asia/Hong_Kong` as the default timezone, while making it configurable for the user's own locale.
5. Ask for only the information needed to build the application. Do not require health details to create a functional template.

## Build the Today tab

Keep the sections in this order:

1. Daily briefing.
2. Today dashboard.
3. Yesterday recap.
4. Quick check-in.
5. Goals list.
6. Recent check-ins, newest first, capped at 12 records.

Use the dashboard to show today's relevant goals and progress without inventing readings. The recap should show the previous local calendar day. Offer quick check-in controls that make it easy to log or revise a goal's daily value. Treat a check-in value of `0` as a real recorded value; it is not a delete command. Use the explicit `deleteCheckin` operation to remove an entry. Apply the progress rules and acceptance cases in [`references/schema.md`](references/schema.md).

Render a briefing recommendation as separate bullet lines. Show recovery tiles only for fields that are present. The recovery signals include time in bed, sleep duration, sleep quality, resting heart rate, and HRV. Put the HRV trend beside the recovery note. Present weather condition, temperature range, rain chance, and suitability status together. Show an indoor alternative only when conditions are marked unsuitable.

## Build the Training tab

Show weekly progress for strength sessions and Zone 2 runs as progress bars, with one marker per day from Monday through Sunday. Do not populate measured progress until the user supplies data.

Provide a static four-session plan in this order:

1. Push: chest, shoulders, and triceps.
2. Legs: quadriceps, glutes, and hamstrings.
3. Pull: back and biceps.
4. Full-body weak points: upper chest, lats, and shoulders.

Each session has three must-do compound movements planned for roughly 30 minutes, followed by four optional movements planned for roughly 30 minutes. Let users substitute generic movements or equivalent equipment targeting the same muscle group and movement pattern when equipment is occupied; preserve sets, reps, and rest, permit switching back, and never rewrite completed sets. Provide stepper controls to add/remove sets (remove only incomplete sets), a movement picker to add movements, and a two-step removal confirmation; prevent removing a movement with completed sets. Label the compounds as the highest-value work and encourage finishing them before leaving. Optional work is only for available time. Describe progressive loading as adding weight every one to two weeks when appropriate, with safe form. Remind users to breathe continuously and not hold their breath. Do not prescribe a plan as medical advice.

## Build the Medical tab

Use a display-only pattern with a checkup banner, completion status, and next-follow-up field. Include a one-page summary dialog with sections for history, year-to-year comparison, questions for a clinician, and notes. Add a newest-first expandable condition timeline, checkup cards, a comparison card, findings with status chips, and a clinician-question list.

Organize medical information into three parts: outpatient findings and treatment, checkup findings, and long-term follow-up. Use only generic placeholders in examples. Use empty templates and user-entered fields only. Do not invent a condition history, test result, measurement, clinician, appointment, finding, or question. Clearly state: **“This tab is for information display only, not diagnosis.”** Keep ranges, if shown in setup guidance, explicitly labelled as synthetic examples rather than defaults.

## Build the Diet tab

Allow viewing meal details by selected calendar date, with totals compared against user-defined targets. Adding, editing, or removing a meal must recalculate and synchronize protein and calorie check-ins for that date. Estimate nutrition with a serving-first method: prefer the stated serving quantity; when weight in grams is known, calculate grams × nutrient density from a named/source-attributed reference. Represent sodium estimates as a range and use its midpoint for totals. Clearly distinguish estimates from measured values; do not use personal or preset targets.

## Build Emotion Practice

Include one starter practice card and eight additional practice cards. Each card has a situation, a practice, and an optional verbatim script. Use neutral fictional situations and scripts. Users may edit or remove all example language.

Include seven cards based on Nonviolent Communication concepts attributed to Marshall Rosenberg: four-element formulas for expressing and empathising; four distinctions; jackal-language rewrite; listening blocks; four steps for anger; moving from “must” to “choose”; and three elements of gratitude. Phrase these as learning prompts, not therapy or crisis support.

## Apply the methodology notes

- For a morning sync, treat the first fetch of a night’s sleep data as the reference; cross-check it against sleep stage fragments (core + deep + REM samples) when fragment data is available — if the first-fetch asleep time matches the fragment sum within about 2 minutes, confirm it as final; if the fragment data itself later updates, update the recorded values to follow the fragments; a session-record revision alone (start time moving later, quality score dropping) is NOT a fragment update and must never overwrite the confirmed value; if no fragment data is available, the first fetch remains the reference. Preserve provenance and fetch time when integrations support them.
- The Health app’s merged sleep numbers are the ultimate reference; if the Health app shows a different number from the first fetch, use the app’s number.
- Assess recovery using the median HRV measured during a strict sleep window together with resting heart rate, sleep, and subjective state. Do not judge recovery from daily-average HRV alone.
- Set daily targets from the user's stated body-composition goals, then adjust them based on a two-to-three-week weight trend. Do not apply example targets as defaults or claim they are medically appropriate.
- Any numbers used in mockups must be clearly marked as synthetic examples. Prefer placeholders such as `{{target}}` and blank states.

## Protect privacy and health safety

Keep personal data local in the default mode or in the storage destination the user chooses. Minimize collection, provide edit/delete controls, and avoid putting health details in analytics, URLs, logs, public examples, or repository fixtures. Do not commit secrets or user records. Do not copy an existing live app's source or database. Local-only means records stay on the device/profile and are not synced; shared-device access and device backups remain the user's responsibility.

Keep Medical content informational. Do not diagnose, recommend treatment, or replace a clinician. For urgent symptoms, direct the user to local emergency services or qualified care rather than relying on the tracker.

## Validate before delivery

Check the tab order and Today section order. Run every progress acceptance case in [`references/schema.md`](references/schema.md), including zero as a stored value and explicit deletion. Confirm that goal deletion also removes its check-ins. Verify Monday week starts, timezone behavior, empty-state rendering, the 12-record recent-check-in cap, and conditional briefing tiles. If multi-user or remote storage is enabled, test cross-user read, write, update, and delete isolation. Inspect generated files, fixtures, screenshots, seeds, and repository history for personal identifiers and real health values before publishing.
