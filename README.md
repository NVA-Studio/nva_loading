# nva_loading

A sleek, zero-dependency FiveM loading screen styled to match the **NVA Studio** UI aesthetic. Built 100% standalone with single-file configuration (`html/config.js`), an auto-cycling info sidebar, a minimal glass loading tab, and automatic suppression of FiveM's native bottom-right spinner.

![nva_loading Preview](https://nva-studio.store/loadingscreen.png)

> **More FiveM Resources:** Check out our full suite of optimized standalone & framework-bridged menus (`nva_lib`, `nva_chat`, `nva_leo`, `nva_admin`, `nva_menu`, `nva_dev`) at **[nva-studio.store](https://nva-studio.store/)** or join our **[Discord](https://discord.gg/RpmfNkMaTZ)**.

<p align="left">
  <a href="https://nva-studio.store/"><img src="https://nva-studio.store/button-nva-studio-store.png" alt="NVA Studio Store" height="144"></a>
  &nbsp;
  <a href="https://discord.gg/RpmfNkMaTZ"><img src="https://nva-studio.store/button-nva-studio-discord.png" alt="NVA Studio Discord" height="144"></a>
</p>

---

## Features

* **100% Standalone (`0.00ms` post-spawn):** No dependencies required (`nva_lib` not needed).
* **Single-File Configuration (`html/config.js`):** Customize server name, accent color, social pills, background media, rules, categorized staff team, keybinds, and music in one place.
* **Auto-Cycling Left Sidebar:** Smoothly cycles through **News** (with optional banner images), **Rules**, **Categorized Team** (*Ownership, Management, Developers*), and **Keys**—or click any tab manually.
* **Slideshow & Video Backgrounds:** Supports multi-image Ken Burns slideshows (`.png`, `.jpg`, `.webp`) or looping local background videos (`.mp4`, `.webm`).
* **Minimal Audio Control:** Subtle `-20 dB` default volume, volume slider, and `SPACE` mute/unmute toggle (`.mp3` and `.ogg` supported).
* **Clean Loading & Spawn Transition:** Minimal frosted-glass progress tab, automatic suppression of FiveM's default busy spinner (`sv_showBusySpinnerOnLoadingScreen`), and radar reset upon spawn.

---

## Installation

1. Download or clone `nva_loading` into your server's `resources` folder.
2. Disable any existing loading screen resource in `server.cfg` and add:
   ```cfg
   ensure nva_loading
   ```
3. Open `nva_loading/html/config.js` to customize your server branding, rules, team, and media.
4. *(Optional)* Drop custom images/videos into `html/backgrounds/` and audio files into `html/music/`, list them in `html/config.js`, and run `refresh` in your server console.

---

## Support & Community

* **Store:** [nva-studio.store](https://nva-studio.store/)
* **Discord:** [discord.gg/RpmfNkMaTZ](https://discord.gg/RpmfNkMaTZ)
