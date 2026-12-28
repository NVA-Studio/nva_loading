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

> **Music isn't included.** Add your own `.mp3` or `.ogg` files to `html/music/` and list them under `music.tracks` in `html/config.js`. Only use music you have the rights to. With no tracks listed, the audio player stays hidden.

---

## Languages

The screen's own words (tab names, mute hint, loading messages) come in English, Spanish, Portuguese, French, German, Italian, Dutch, Polish and Turkish. Set `language` at the top of `html/config.js`, for example `language: "es",`. Your server name, news, rules, team and keys show exactly as you write them in `config.js`.

## License

**nva_loading is free, but it is not open source.** It's released under the
[NVA Studio Free Resource License](LICENSE). In short:

- ✅ Use it on servers you own or run, including servers that make money, and change it for your own server.
- ❌ Don't sell it, put it in anything paid, re-upload it anywhere else, or remove the credits.
- ❌ Don't claim it as your own or use the NVA Studio name or logo for your own products.

Want to share it? Link to this repository or to [nva-studio.store/products/loading-screen](https://nva-studio.store/products/loading-screen).
Questions or permission requests: [Discord](https://discord.gg/RpmfNkMaTZ).

The default background images are NVA Studio artwork. Replace them with your own, but don't reuse them in other products.

## Links

- **Store:** [nva-studio.store/products/loading-screen](https://nva-studio.store/products/loading-screen)
- **Docs:** [nva-studio.store/docs/loading-screen](https://nva-studio.store/docs/loading-screen)
- **Support:** [Discord](https://discord.gg/RpmfNkMaTZ)

© 2026 NVA Studio. All rights reserved except as granted in the [LICENSE](LICENSE).
