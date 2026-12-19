# World Runtime Data

Already tracked in this folder: `world-config.json`, `devour-state.json`, and `shops-config.json`.

Additional persistent user media caches to copy here if they exist in your Obsidian vault:

- **`assets-cache.json`** *(moved from `config/assets-cache.json`)*
  - **Purpose:** Stores user-uploaded SVG and base64 WebP shop assets managed by `shop.js`.
  - **Important:** Treat as persistent user data, not a disposable cache — copy your existing vault file here to avoid losing uploaded icons/backgrounds.
- **`region-assets-cache.json`** *(moved from `config/region-assets-cache.json`)*
  - **Purpose:** Stores user-uploaded global and per-region map/banner media managed by `regions.js`.
  - **Note:** If absent, `regions.js` will auto-create an empty file on first load, so copy your existing file first if you already uploaded region images.
