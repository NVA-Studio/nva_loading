const LoadingConfig = {
    // Center Hero Branding
    serverName: "NVA ROLEPLAY",
    serverSub: "ROLEPLAY", // Highlighted second word
    subtitle: "Serious roleplay, custom systems, and 0.00ms optimized performance.",
    accentColor: "#38bdf8",

    // Social / Info Pills under the center title
    socials: [
        { label: "Discord", url: "discord.gg/EA79urgkv", icon: "discord" },
        { label: "Store",   url: "nva-studio.store",    icon: "store" },
        { label: "YouTube", url: "@NVAStudio",          icon: "youtube" }
    ],

    // Background: 'slideshow' | 'video'
    background: {
        mode: "slideshow",
        slideshowIntervalMs: 8000,
        images: [
            "backgrounds/bg1.jpg",
            "backgrounds/bg2.jpg",
            "backgrounds/bg3.jpg"
        ],
        videoFile: "backgrounds/intro.mp4"
    },

    // Top-Left: Server News & Announcements (Optional image per card)
    news: [
        {
            title: "Welcome to Season 1",
            image: "backgrounds/bg1.jpg", // Leave "" for text-only card
            text: "Explore custom departments, player-owned businesses, and optimized gameplay."
        },
        {
            title: "NVA Suite Live",
            image: "",
            text: "Featuring custom LEO dispatch, Discord role chat tags, and sleek menus."
        }
    ],

    // Bottom-Left: Staff Team
    staff: [
        { name: "NVA Studio", role: "Owner",     color: "#f43f5e" },
        { name: "Server Lead", role: "Head Admin", color: "#fb923c" },
        { name: "Core Dev",    role: "Developer",  color: "#38bdf8" }
    ],

    // Top-Right: Keybinds & Rules Quick List
    keybinds: [
        { key: "F1", action: "Player & Vehicle Menu" },
        { key: "F6", action: "LEO / Admin Suite" },
        { key: "F7", action: "Submit Player Report" },
        { key: "T",  action: "Open Server Chat" },
        { key: "SPACE", action: "Pause / Play Music" }
    ],

    // Bottom-Right: Music Player (Drop .mp3 or .ogg files into html/music/)
    // NOTE: Local .mp3/.ogg files are recommended because YouTube blocks embedding on most copyrighted songs!
    music: {
        enabled: true,
        autoplay: true,
        defaultVolume: 0.08, // ~ -20 dB subtle background volume
        tracks: [
            { title: "Midnight Cruise", artist: "NVA Audio", file: "music/track1.mp3" }
        ]
    }
};
