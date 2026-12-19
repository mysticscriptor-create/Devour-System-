# Shared Configuration

Place your existing private configuration file here inside your Obsidian vault:

- **`prowess_config.json`** *(moved from vault root)*
  - **Purpose:** Stores AI provider API keys, the active provider, and the active model.
  - **Used by:** `prowess_v4.js` (R/W), `marc_prowess.js` (R/W), `generate.js` (R), and `prowess-tracker.md` (R).
  - **Important:** Do **not** create a placeholder copy or commit this file to GitHub — it contains private API keys.
