# Sleep and recovery methodology reference

Use this guidance only when a tracker includes sleep-data integrations or recovery summaries. Preserve source provenance and fetch time whenever the integration supports them. Do not invent missing measurements or present this methodology as diagnosis or medical advice.

## Sleep-data reconciliation

- Treat the first fetch for a night's sleep as the initial reference. When sleep-stage fragments (core, deep, and REM) are available, compare their sum with the first-fetch asleep duration. If they agree within about two minutes, treat that duration as confirmed.
- If the fragment data later changes, update the recorded value to follow the updated fragments. A session-record revision by itself—for example, a later start time or lower quality score—is not a fragment update and must not overwrite the confirmed duration.
- If no fragment data is available, retain the first fetch as the reference.
- If the source Health app provides merged sleep values that differ from the first fetch, use the app's merged values as the ultimate reference.

## Recovery context

Assess recovery using the median HRV measured during a strict sleep window alongside resting heart rate, sleep, and subjective state. Do not judge recovery from daily-average HRV alone.

Set nutrition or body-composition goals only from user-stated objectives, then allow the user to reassess them against a multi-week trend. Do not present illustrative targets as defaults or medically appropriate targets.
