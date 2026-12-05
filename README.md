# SkillBridge — Digital Skill Assessment & Learning Recommendation Portal
**HACK-NOVA 2026 | Domain 2: Web Development | PS-HN-12**

## Folder Structure
```text
SkillBridge/
├── index.html       # Main application layout & navigation shell
├── styles.css       # Complete responsive styling + print stylesheet
├── js/
│   ├── data.js      # 4 career tracks, 64 curated MCQs, 48 free resources, demo dataset
│   ├── charts.js    # 100% offline SVG charts (Bar, Radar, Progress Line)
│   └── app.js       # Quiz engine, gap diagnostics, localStorage persistence, exports
└── README.md
```

## How to Run (Zero Build Tools Needed)
1. Unzip `SkillBridge_PS-HN-12.zip`.
2. Double-click `SkillBridge/index.html` to open directly in Chrome/Edge/Firefox — **or** open the `SkillBridge/` folder in **VS Code** and run **Live Server**.
3. To host online for judging, push the `SkillBridge/` files to a GitHub repository and enable **GitHub Pages**.

## PS-HN-12 Core Features Covered
- **Student profile & career/learning goal selection** (4 tracks + custom topic target sliders)
- **Topic-based MCQ assessments** (12-question full diagnostics + focused topic quizzes with timer & navigator)
- **Automatic scoring & topic-wise results** (instant review + concept explanations)
- **Skill-gap summary** (`Gap = max(0, Target % − Latest Score %)` + missed concepts + Bar/Radar charts)
- **Recommendations linked to learning goals** (48 curated free resources auto-ranked by largest skill gap with completion tracking)
- **Progress tracking across attempts** (history table, progression chart, Markdown/JSON/PDF report exports)
