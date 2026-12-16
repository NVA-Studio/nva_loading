# nva_loading — Modern FiveM Frosted-Glass Loading Screen

A sleek, lightweight, zero-dependency FiveM loading screen styled to match the **NVA Studio** UI aesthetic. Features an auto-cycling left sidebar (**News, Rules, Team Categories, and Keybinds**), a centered server title with social links, a minimal glass loading progress tab, and a subtle background audio player with volume control and `Spacebar` mute.

---

## Requirements
* **None** — 100% Standalone (`0.00ms` runtime after spawn). Does not require `nva_lib` or any framework.

---

## Folder Structure
```text
nva_loading/
├── fxmanifest.lua
├── client.lua
└── html/
    ├── index.html
    ├── config.js           <-- Edit everything here
    ├── style.css
    ├── app.js
    ├── backgrounds/        <-- Place .png/.jpg/.webp images or .mp4/.webm video here
    └── music/              <-- Place .mp3 or .ogg audio files here
```

---

## Installation
1. Place the `nva_loading` folder inside your server's `resources` directory.
2. Add `ensure nva_loading` to your `server.cfg`:
   ```cfg
   ensure nva_loading
   ```
3. *(Important)* If you have another loading screen resource in your `server.cfg` (such as `loadscreen` or `qb-loading`), disable or remove it so `nva_loading` takes over cleanly.
4. Open `nva_loading/html/config.js` to customize your server name, accent color, backgrounds, rules, team categories, keybinds, and music.

---

## Adding Custom Backgrounds & Music

### 1. Custom Background Images or Video
* Drop your images (`.png`, `.jpg`, `.webp`) or video (`.mp4`, `.webm`) into `nva_loading/html/backgrounds/`.
* Reference them in `html/config.js` (paths are relative to `html/`):
  ```javascript
  background: {
      mode: "slideshow", // 'slideshow' or 'video'
      slideshowIntervalMs: 8000,
      images: [
          "backgrounds/bg.png",
          "backgrounds/bg2.jpg"
      ],
      videoFile: "backgrounds/intro.mp4"
  },
  ```

### 2. Custom Background Music
* Drop your audio files (`.mp3` or `.ogg`) into `nva_loading/html/music/`.
* Reference them in `html/config.js`:
  ```javascript
  music: {
      enabled: true,
      autoplay: true,
      defaultVolume: 0.08, // 0.0 to 1.0 (0.08 = ~ -20 dB subtle volume)
      tracks: [
          { file: "music/track1.mp3" },
          { file: "music/track2.ogg" }
      ]
  }
  ```
* **Important:** Whenever you add new image, video, or audio files to `html/backgrounds/` or `html/music/`, run **`refresh`** in your server console so FiveM indexes the new files.

---

## Controls & Automatic Shutdown
* **`SPACE`** — Mute or unmute background audio during loading.
* **Volume Slider (Bottom-Right)** — Adjust background audio volume on the fly.
* **Sidebar Tabs (`NEWS`, `RULES`, `TEAM`, `KEYS`)** — Automatically cycles every `7` seconds (`sidebarCycleSeconds` in `config.js`) or can be clicked manually anytime.
* **Clean Radar Reset:** Automatically shuts down the loading NUI upon `playerSpawned` and resets the GTA radar/minimap state (`SetBigmapActive(false, false)`).

---

## Support
* **Store:** https://nva-studio.store
* **Discord:** https://discord.gg/RpmfNkMaTZ
