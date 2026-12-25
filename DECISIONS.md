# Decisions — themoondevs-studio-tool

- **Option 3 Release Tracker over Release Page / Idea Machine:** Genuine studio need, demonstrates product thinking + working interactions without brittle AI API setup. Page is visual-only; Idea Machine depends on external API keys at review time.
- **Stack React + TypeScript + Tailwind:** Fast, polished UI, type-safe data model for releases.
- **localStorage persistence:** No backend needed; data survives refresh, reviewer sees real state changes immediately.
- **Release Readiness Indicator (the "go further" move):** Scores completeness (cover, credits, description, links) per release — turns CRUD demo into actual studio workflow tool. Brief explicitly says "Go further… we notice."
- **v2 "Moonroom" hybrid (25 Dec):** Submit as Release Tracker, but ship Page Preview + Spark Generator inside it — one app shows all 3 brief options. Spark uses local templates, NOT a live AI API: reviewer ke time pe API key fail hone ka risk zero, README mein AI-API extension path clear likha hoga. Tiered plan (P0/P1/P2) taaki crazy features time khaake core ship na rokein. Company market-ready MVP bechti hai (25 Dec site check) — isliye polish + working live link code perfection se upar hai.
- **Deadline buffer:** Portal shows two dates (28 Dec 11:59 PM / 29 Dec 5:29). Ship target = 28 Dec night.
