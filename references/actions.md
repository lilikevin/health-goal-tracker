# Action reference

Expose these seven logical operations. Adapt names to the application's API conventions while retaining the behavior and authorization checks.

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

Accept `goal_id`, local `date`, and numeric `value`. Upsert by `(goal_id, date)` so repeated submissions revise the same daily entry. A value of `0` deletes that entry. Validate ownership, goal existence, date format, and numeric finiteness. Do not silently convert missing input to zero.

## `setDailyBriefing`

Accept a local `date` and any subset of the 16 optional briefing fields. Upsert by date, preserving fields not supplied if the caller requests a partial update. Validate numeric and boolean values, and store a clear null when a field is intentionally cleared. Show weather suitability as a status chip; render `indoor_alternative` only when suitability is false.

## Shared behavior

Authorize every operation for the current user. Never expose another user's records. Keep date interpretation consistent across the API, database, and UI. Make repeated calls safe where practical, and return actionable validation errors without including sensitive values in logs.
