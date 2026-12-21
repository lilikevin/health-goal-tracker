# Health Goal Tracker skill

A reusable product-design skill for planning or building a personal health-goal tracker. It covers five tabs—Today, Training, Medical, Diet, and Emotion Practice—and includes product-design requirements for customizable training, confirmed AI proposals, workout history, timers, a user-defined equipment inventory, nutrition and medical templates, logical data schemas, action behavior, privacy guidance, and a Traditional Chinese interactive demo.

## Repository contents

- [`SKILL.md`](SKILL.md): build workflow, tab requirements, health-data safeguards, and acceptance checks.
- [`references/schema.md`](references/schema.md): logical schemas for goals, check-ins, briefings, training, meals, and medical display records.
- [`references/actions.md`](references/actions.md): read/write behavior for tracker records, training-plan changes, and nutrition logging.
- [`references/sleep-methodology.md`](references/sleep-methodology.md): source handling and recovery methodology for optional sleep-data integrations.
- [`README.zh-TW.md`](README.zh-TW.md): Traditional Chinese introduction.
- [`demo/`](demo/): a self-contained Traditional Chinese browser demo.

## Use the skill

Provide `SKILL.md` and the relevant references to your coding agent, along with the platform, storage choice, and requested scope. The skill starts from blank records and generic fields; do not require health details to create a functional template. Users define their own targets. Illustrative values are not health recommendations.

## Product design

- **Today:** daily briefing, progress dashboard, previous-day recap, quick check-in, goals, and recent records.
- **Training:** user-configurable sessions per week, session order, movements, sets, reps, and rest. Users define weak muscles/movements; plans can prioritize them or add focused work. Optional AI drafts and adjustments use user-provided constraints and require explicit confirmation before changes apply. Each session supports per-set weight/reps/status records, history, backfilling, progress review, automatic adjustable rest countdowns, and a separate workout elapsed timer. Each user builds their own equipment inventory with Chinese and/or English names, optional aliases, and optional attached images. AI plans and same-purpose alternatives are restricted to that user’s inventory; there is no fixed equipment list. Substitutions preserve movement purpose and plan prescriptions; completed records are protected.
- **Medical:** display-only information grouped into outpatient findings and treatment, checkup findings, and long-term follow-up. Use generic placeholders; do not diagnose or recommend treatment.
- **Diet:** date-based meal details and nutrition totals compared with user-defined targets. Meal changes synchronize protein and calorie check-ins. Estimates retain source attribution, prioritize serving quantities, use grams × source density when applicable, and show sodium as a range with its midpoint used in totals.
- **Emotion Practice:** neutral fictional practice prompts and Nonviolent Communication learning cards.

## Training design details

The schedule is not restricted to a preset split or number of weekly sessions. See [`references/schema.md`](references/schema.md) and [`references/actions.md`](references/actions.md) for data and operation requirements, including proposal confirmation, per-set history, user-defined bilingual equipment inventory, optional image attachments, inventory-only AI planning and substitutions, and timers. Any generic equipment example is a placeholder, not a fixed branch/model list.

## Demo status

The `demo/` folder contains a standalone Traditional Chinese browser demo. User-entered data stays in browser local storage; the initial state is blank and contains no sample health records. **The demo includes editable bilingual equipment rows with muscle groups, cues and image-URL previews; editable bilingual exercises with primary/secondary muscles, prepare/move/control cues, searchable muscle groups, and user-entered hypertrophy/strength/endurance prescription tables; removable workout-log rows; editable weekly tracking targets; and blank medical-entry templates. Today opens with four navigable summary tiles, a one-line training summary, yesterday comment and today outlook. It does not implement AI schedule generation, per-set workout history/timers or plan authoring, the Diet tab or supplement records, or the complete three-group Medical organization. It starts without preloaded records; older locally stored demo records are not silently deleted.** These remain product-design requirements in the skill and references, not features of the demo. Open `demo/index.html` in a browser or serve the folder with a static HTTP server.

## Privacy and health safety

Keep this public repository limited to generic design material. Never commit health records, personal identifiers, exports, screenshots, or credentials. The default storage mode is single-user and local-only; local storage does not isolate data from other people using the same device profile. Medical content is for information display only, not diagnosis, treatment, or a substitute for qualified care.

## License

MIT License. See [`LICENSE`](LICENSE).
