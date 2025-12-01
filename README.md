# Restaurant Menu (minimal)

This is a minimal React + Vite scaffold for a restaurant menu with:
- Public menu page
- Admin dashboard (Settings, Categories, Menu Items)
- Context-based state
- Local preview for images (data saved to app state and localStorage)
- Export current data as JSON from Settings

How to run:
1. npm install
2. npm run dev

Notes:
- This project uses the `public/data/*.json` files as initial seed data.
- Admin changes update app state and localStorage. Use "Export JSON" to download the current data.
- This is a temporary, frontend-only solution. Later you can integrate Firebase/Firestore for persistence.
