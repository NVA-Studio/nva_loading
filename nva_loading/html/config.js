const LoadingConfig = {
    // Language of the screen's own words: en, es, pt, fr, de, it, nl, pl, tr
    language: "en",

    // Center Hero Branding
    serverName: "NVA Studio",
    serverSub: "Loading Screen",
    subtitle: "Development Server, custom systems, and 0.00ms optimized performance.",
    accentColor: "#38bdf8",

    // Social / Info Pills under the center title
    socials: [
        { label: "DISCORD", url: "discord.gg/RpmfNkMaTZ" },
        { label: "STORE",   url: "nva-studio.store" },
        { label: "YOUTUBE", url: "@NextVisionaryArts" }
    ],

    // Background: 'slideshow' | 'video'
    background: {
        mode: "slideshow",
        slideshowIntervalMs: 8000,
        images: [
            "backgrounds/bg.png"
        ],
        videoFile: "backgrounds/intro.mp4"
    },

    // Left Sidebar Auto-Cycle Speed (seconds per tab, 0 = manual only)
    sidebarCycleSeconds: 8,

    // Left Sidebar Tab 1: Server News
    news: [
        {
            title: "Welcome to Season 1",
            image: "backgrounds/banner.png",
            text: "Explore custom departments, player-owned businesses, and optimized gameplay."
        },
        {
            title: "Updates",
            image: "",
            text: "New custom LEO Menu, chat tags, and other menus."
        }
    ],

    // Left Sidebar Tab 2: Server Rules Template
    rules: [
        { num: "01", title: "Respect All Players", desc: "Zero tolerance for hate speech, slurs, harassment, or toxic behavior in-game or in Discord." },
        { num: "02", title: "Value Your Life (NVL)", desc: "Act realistically when threatened with lethal force or outnumbered." },
        { num: "03", title: "No RDM or VDM", desc: "Do not attack players or use vehicles as weapons without valid roleplay initiation." },
        { num: "04", title: "No Metagaming", desc: "Never use Discord, streams, or external info for in-character advantage." },
        { num: "05", title: "Stay In Character", desc: "Keep OOC talk out of voice chat. Use /report or F7 if an issue occurs." },
        { num: "06", title: "No Exploiting or Cheating", desc: "Using third-party menus, dupes, or map glitches results in a permanent ban." }
    ],

    // Left Sidebar Tab 3: Team Categories
    team: [
        {
            category: "Ownership",
            members: [
                { name: "[Name]", role: "Owner",    color: "#f43f5e" },
                { name: "[Name]", role: "Owner",    color: "#f43f5e" },
                { name: "[Name]", role: "Co-Owner", color: "#fb7185" }
            ]
        },
        {
            category: "Management",
            members: [
                { name: "[Name]", role: "Civilian Operations Manager", color: "#38bdf8" },
                { name: "[Name]", role: "Department Manager", color: "#38bdf8" },
                { name: "[Name]", role: "Development Manager", color: "#38bdf8" },
                { name: "[Name]", role: "Staff Manager", color: "#38bdf8" }
            ]
        },
        {
            category: "Developers",
            members: [
                { name: "[Name]", role: "Lead Developer", color: "#38bdf8" },
                { name: "[Name]", role: "Asset Developer",      color: "#60a5fa" },
                { name: "[Name]", role: "Script Developer",      color: "#60a5fa" },
                { name: "[Name]", role: "EUP Developer",      color: "#60a5fa" },

            ]
        }
    ],

    // Left Sidebar Tab 4: Quick Controls
    keybinds: [
        { key: "F1",    action: "Player & Vehicle Menu" },
        { key: "F4",    action: "LEO Interaction Menu" },
        { key: "F7",    action: "Call for staff or use /report [reason]" },
        { key: "T",     action: "Open Server Chat" },
        { key: "SPACE", action: "Pause / Resume Audio" }
    ],

    // Minimal Audio Player (Drop .mp3 or .ogg files into html/music/)
    music: {
        enabled: true,
        autoplay: true,
        defaultVolume: 0.08, // ~ -20 dB subtle background volume
        // No music is included. Add your own (only music you have the rights to), e.g.:
        // tracks: [ { file: "music/my-song.mp3" }, { file: "music/another.ogg" } ]
        tracks: []
    }
};
