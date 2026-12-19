# Action reference

Expose these eight logical operations. Adapt names to the application's API conventions while retaining the behavior and authorization checks.

## `getDashboard`

Return the selected local date's briefing, dashboard totals, active goals and today's progress, yesterday's recap, and the 12 most recent check-ins. Use Monday-start weeks for weekly summaries. Omit unavailable health readings rather than substituting zero. Apply the user's configured timezone; the reference default is `Asia/Hong_Kong`.

## `createGoal`

Create a goal from `title`, `category`, `kind`, optional `target`, `unit`, `note`, `status`, and `target_date`. Validate category, kind, and status against the schema. Default status to `active` only as an application-state default, not a health target. Generate `id` and `created_at` server-side.

## `updateGoal`

Update allowed editable fields on an existing goal. Validate enums and numeric target values. Preserve omitted fields. Return the updated record or a not-found result.

## `setGoalStatus`

Set status to `active`, `paused`, or `done`. Reject any other state. Keep check-in history unless the goal itself is deleted.

## `deleteGoal`

Delete the goal and all associated check-ins in one transaction or with a configured cascade. Return an explicit success or not-found result. Apply the app's normal confirmation UX before destructive deletion.

## `logCheckin`

Accept `goal_id`, local `date`, and a finite non-negative numeric `value`. Upsert by `(goal_id, date)` so repeated submissions revise the same daily entry. A value of `0` is a real recorded value and must be stored. Reject missing values rather than converting them to zero. To remove a record, call `deleteCheckin`.

## `deleteCheckin`

Accept `goal_id` and local `date`; delete the matching check-in for that goal and date. Return an explicit success or not-found result. Apply user ownership checks before deletion. This is the only operation for deleting an individual check-in.

## `setDailyBriefing`

Accept a local `date` and any subset of the 16 optional briefing fields. Upsert by date, preserving fields not supplied if the caller requests a partial update. Validate numeric and boolean values, and store a clear null when a field is intentionally cleared. Show weather suitability as a status chip; render `indoor_alternative` only when suitability is false.

## Shared behavior

The default deployment is single-user and local-only, with one profile and no remote sync. If multi-user or remote storage is enabled, authorize every operation from the authenticated server-side identity and scope every read, insert, update, and delete to that owner. Never trust a client-supplied owner identifier or expose another user's records. Keep date interpretation consistent across the API, database, and UI. Make repeated calls safe where practical, and return actionable validation errors without including sensitive values in logs.


## Training plan operations

- `saveEquipmentItem` / `updateEquipmentItem` / `deleteEquipmentItem`: create and maintain the current user’s inventory entry with user-entered Chinese and/or English name, optional aliases/notes, and optional image attachment. Validate ownership; do not seed a fixed equipment list. On deletion, handle references without altering completed workout history.
- `searchEquipment`: search only the current user’s inventory by their entered names/aliases in Chinese and English; return their optional image reference when available.
- `substituteMovementEquipment`: alternatives must be present in the current user’s inventory and match the target muscle group and movement pattern; preserve planned sets, reps, and rest. Allow restoring the original equipment. Do not modify completed sets.
- `adjustMovementSets`: add incomplete sets, or remove a specified number of incomplete sets only; reject removal that would affect completed sets.
- `addMovement`: add a selected movement with its plan prescription.
- `removeMovement`: first present a confirmation step, then confirm removal; reject if any set is completed.

## Meal and nutrition operations

- `getMealsByDate`: return that date's meal details, derived totals, and target comparison, clearly identifying estimates.
- `saveMeal` and `removeMeal`: after every successful mutation, recompute daily protein and calorie totals and upsert the corresponding check-ins for that date in the same transaction (or equivalent atomic workflow). Removing the last meal must synchronize totals to zero or the product's explicit empty-day state consistently; never retain stale totals.
- `estimateNutrition`: prioritize serving-based estimates; if weight in grams is used, multiply grams by source nutrient density. Preserve source attribution. For sodium, retain a range and aggregate using each estimate's midpoint. Missing source data remains unavailable rather than invented.

All operations must preserve user ownership and local-date interpretation from the shared behavior above.


## Schedule, weakness, AI proposal, workout log, and timer operations

- `saveTrainingSchedule`: create/update the user's configurable weekly session count, ordered session labels, movements, and per-set prescriptions (sets, reps, rest, optional target load). Validate coherent non-negative/rest and positive set/repetition values. Preserve history when a plan revision changes.
- `setWeaknessPreferences`: save/remove user-defined target muscle groups or movements and priorities. Do not infer these values.
- `proposeScheduleWithAI`: use only user-provided time/availability, the current user’s equipment inventory, goals, weakness preferences, and progress. Never assume the availability of any unlisted equipment or a particular gym branch/model. Return a reviewable full diff and rationale in pending state; if available equipment is insufficient, disclose this and offer suitable inventory-matched or no-equipment alternatives where appropriate. Never apply changes in this operation.
- `confirmScheduleProposal` / `rejectScheduleProposal`: require an explicit user decision; only confirmation applies the reviewed proposal as a new schedule revision. Reject stale proposals if the active schedule changed after generation and request a fresh proposal rather than silently merging.
- `logWorkoutSet`: append or update an explicitly selected workout instance's set record with actual weight, reps, status, and timestamp. Keep completed records immutable to unrelated plan edits.
- `backfillWorkout`: create a workout instance for a user-selected past date and allow recording its sets; clearly distinguish entry date from workout date. Never prefill invented measurements.
- `getTrainingHistory`: return only the user's saved sessions/sets for requested filters and derived comparisons; missing logs remain missing, not zero.
- `startRestTimer`, `updateRestDuration`, `pauseRestTimer`, `stopRestTimer`, `startWorkoutTimer`, `pauseWorkoutTimer`, `stopWorkoutTimer`: rest countdown can start on set completion using configured rest seconds; allow adjustment. Total workout elapsed timer is independent. Timer actions must not imply a set was completed.

All operations follow the existing storage and ownership rules. Do not put user-specific workout records in public fixtures or logs.
