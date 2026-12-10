# Health Goal Tracker skill

A reusable skill for building a personal health-goal tracker with four tabs: Today, Training, Medical, and Emotion Practice. It captures the generic information architecture and interaction patterns while keeping every user's records independent.

## Contents

- [`SKILL.md`](SKILL.md): build workflow, tab requirements, display patterns, methodology, and safety guidance.
- [`references/schema.md`](references/schema.md): goal, check-in, briefing, and medical display-template schemas.
- [`references/actions.md`](references/actions.md): behavior for the eight core operations.
- [`README.zh-TW.md`](README.zh-TW.md): Traditional Chinese introduction.
- [`demo/`](demo/): a self-contained Traditional Chinese interactive web demo.

## Use the skill

Give the skill file to your coding agent, then describe the platform, storage choice, and features you want. The skill starts from blank records; supply only data you choose to enter into your own application. Set targets and units for yourself rather than treating illustrative values as recommendations.

## Privacy and health information

This repository contains generic product design only. It does not include a live application's source or database, personal identifiers, or real health records. Medical fields are templates for user-entered information. The Medical tab is for information display only, not diagnosis.

Keep health records private, minimize collection, and do not commit user data, exports, screenshots, or credentials to a public repository. Read [`references/schema.md`](references/schema.md) before adapting data storage and [`references/actions.md`](references/actions.md) before implementing writes.

## Design outline

The Today tab places the daily briefing, current dashboard, prior-day recap, quick check-in, goals, and latest 12 check-ins in that order. Training provides weekly activity views and an editable four-session plan. Medical provides user-owned display templates. Emotion Practice combines fictional practice prompts with Nonviolent Communication learning cards.

## Interactive demo

The [`demo/`](demo/) folder contains the standalone HTML, CSS, and JavaScript for a Traditional Chinese example. Open `demo/index.html` in a browser or serve the folder with a static HTTP server. Its sample data is synthetic, and user-entered records stay in browser local storage.

## License

This repository is licensed under the MIT License. See [`LICENSE`](LICENSE) for the full license text.
