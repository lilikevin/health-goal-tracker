# Health Goal Tracker skill

A reusable product-design skill for planning or building a personal health-goal tracker. It covers five tabs—Today, Training, Medical, Diet, and Emotion Practice—and includes logical data schemas, action behavior, privacy guidance, and a Traditional Chinese interactive demo.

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
- **Training:** weekly activity view and a four-session plan. Equipment substitutions must preserve the target muscle group and movement pattern; plan prescriptions and completed sets are protected according to the schema. Set changes affect incomplete sets only, and movement add/remove follows selection and confirmation rules.
- **Medical:** display-only information grouped into outpatient findings and treatment, checkup findings, and long-term follow-up. Use generic placeholders; do not diagnose or recommend treatment.
- **Diet:** date-based meal details and nutrition totals compared with user-defined targets. Meal changes synchronize protein and calorie check-ins. Estimates retain source attribution, prioritize serving quantities, use grams × source density when applicable, and show sodium as a range with its midpoint used in totals.
- **Emotion Practice:** neutral fictional practice prompts and Nonviolent Communication learning cards.

## Demo status

The `demo/` folder contains a standalone Traditional Chinese browser demo. User-entered data stays in browser local storage; loaded examples are synthetic. **The demo has not yet implemented the newly specified Diet tab, editable training-plan workflows, or the complete three-group Medical organization.** These are currently product-design requirements in the skill and references, not features of the demo. Open `demo/index.html` in a browser or serve the folder with a static HTTP server.

## Privacy and health safety

Keep this public repository limited to generic design material. Never commit health records, personal identifiers, exports, screenshots, or credentials. The default storage mode is single-user and local-only; local storage does not isolate data from other people using the same device profile. Medical content is for information display only, not diagnosis, treatment, or a substitute for qualified care.

## License

MIT License. See [`LICENSE`](LICENSE).
