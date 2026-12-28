const cfg = typeof LoadingConfig !== 'undefined' ? LoadingConfig : {};

// The screen's own words in the chosen language (see lang.js)
const words = (typeof LoadingWords !== 'undefined' && LoadingWords[cfg.language]) || null;
function tr(text, value) {
    const i = words ? LoadingEnglish.indexOf(text) : -1;
    const out = i >= 0 ? words[i] : text;
    return value === undefined ? out : out.replace('%s', () => value);
}
if (words) {
    document.documentElement.lang = cfg.language;
    document.querySelectorAll('.s-tab').forEach((b, i) => { b.textContent = words[i]; });
    const hint = document.querySelector('.audio-hint');
    if (hint) hint.lastChild.textContent = ` ${words[4]}`;
    document.getElementById('load-status').textContent = words[5];
}

if (cfg.accentColor) {
    document.documentElement.style.setProperty('--accent', cfg.accentColor);
    document.documentElement.style.setProperty('--accent-soft', `${cfg.accentColor}2b`);
}

document.getElementById('hero-main').textContent = cfg.serverName || 'NVA';
document.getElementById('hero-accent').textContent = cfg.serverSub || 'ROLEPLAY';
document.getElementById('hero-sub').textContent = cfg.subtitle || '';

const socialRow = document.getElementById('social-row');
(cfg.socials || []).forEach((s) => {
    const pill = document.createElement('div');
    pill.className = 'social-pill';
    pill.innerHTML = `<span>${s.label}</span> ${s.url}`;
    socialRow.appendChild(pill);
});

// Background Slideshow / Video
const bgCfg       = cfg.background || {};
const slideshowEl = document.getElementById('bg-slideshow');
const videoEl     = document.getElementById('bg-video');

if (bgCfg.mode === 'video' && bgCfg.videoFile) {
    videoEl.src = bgCfg.videoFile;
    videoEl.classList.remove('hidden');
} else {
    const imgs = Array.isArray(bgCfg.images) ? bgCfg.images : [];
    const slides = imgs.map((url, i) => {
        const div = document.createElement('div');
        div.className = 'bg-slide' + (i === 0 ? ' active' : '');
        div.style.backgroundImage = `url("${url}")`;
        slideshowEl.appendChild(div);
        return div;
    });

    if (slides.length > 1) {
        let cur = 0;
        setInterval(() => {
            slides[cur].classList.remove('active');
            cur = (cur + 1) % slides.length;
            slides[cur].classList.add('active');
        }, bgCfg.slideshowIntervalMs || 8000);
    }
}

// Populate Left Sidebar Tabs (News, Rules, Team Categories, Keys)
const newsPane = document.getElementById('pane-news');
(cfg.news || []).forEach((n) => {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
        ${n.image ? `<img class="news-img" src="${n.image}" alt="">` : ''}
        <div class="news-body">
            <h4>${n.title}</h4>
            <p>${n.text}</p>
        </div>
    `;
    newsPane.appendChild(card);
});

const rulesPane = document.getElementById('pane-rules');
(cfg.rules || []).forEach((r) => {
    const row = document.createElement('div');
    row.className = 'list-row';
    row.innerHTML = `
        <span class="num-badge">${r.num}</span>
        <div class="row-info">
            <h4>${r.title}</h4>
            <p>${r.desc}</p>
        </div>
    `;
    rulesPane.appendChild(row);
});

const teamPane = document.getElementById('pane-team');
(cfg.team || []).forEach((group) => {
    if (group.category) {
        const header = document.createElement('div');
        header.className = 'team-cat-header';
        header.textContent = group.category;
        teamPane.appendChild(header);
    }
    (group.members || []).forEach((m) => {
        const row = document.createElement('div');
        row.className = 'list-row split-row';
        row.innerHTML = `
            <span class="row-label">${m.name}</span>
            <span class="role-pill" style="color:${m.color || '#38bdf8'};border-color:${m.color || '#38bdf8'}55">${m.role}</span>
        `;
        teamPane.appendChild(row);
    });
});

const keysPane = document.getElementById('pane-keys');
(cfg.keybinds || []).forEach((k) => {
    const row = document.createElement('div');
    row.className = 'list-row split-row';
    row.innerHTML = `
        <span class="row-label">${k.action}</span>
        <span class="kbd-pill">${k.key}</span>
    `;
    keysPane.appendChild(row);
});

// Auto-Cycle Left Sidebar
const tabOrder   = ['news', 'rules', 'team', 'keys'];
let curTabIdx    = 0;
const cycleFill  = document.getElementById('cycle-fill');
const cycleMs    = (Number(cfg.sidebarCycleSeconds) || 0) * 1000;
let cycleTimer   = null;

function activateSidebarTab(idx) {
    curTabIdx = (idx + tabOrder.length) % tabOrder.length;
    const name = tabOrder[curTabIdx];

    document.querySelectorAll('.s-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
    document.querySelectorAll('.s-pane').forEach((p) => p.classList.toggle('active', p.id === `pane-${name}`));

    if (cycleMs > 0 && cycleFill) {
        cycleFill.style.transition = 'none';
        cycleFill.style.width = '0%';
        void cycleFill.offsetWidth;
        cycleFill.style.transition = `width ${cycleMs}ms linear`;
        cycleFill.style.width = '100%';
    }
}

function startSidebarCycle() {
    clearInterval(cycleTimer);
    if (cycleMs > 0) {
        cycleTimer = setInterval(() => activateSidebarTab(curTabIdx + 1), cycleMs);
    }
}

document.querySelectorAll('.s-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
        const idx = tabOrder.indexOf(btn.dataset.tab);
        if (idx !== -1) {
            activateSidebarTab(idx);
            startSidebarCycle();
        }
    });
});

activateSidebarTab(0);
startSidebarCycle();

// Minimal Audio Player (Volume Slider + Spacebar Mute/Unmute)
const musicCfg  = cfg.music || {};
const audioDock = document.getElementById('audio-dock');
const audio     = document.getElementById('audio-player');
const volSlider = document.getElementById('vol-slider');
const stateDot  = document.getElementById('audio-state-dot');

const tracks = Array.isArray(musicCfg.tracks) ? musicCfg.tracks : [];
let trackIdx = 0;

if (!musicCfg.enabled || tracks.length === 0) {
    audioDock.classList.add('hidden');
} else {
    const startVol = musicCfg.defaultVolume !== undefined ? Number(musicCfg.defaultVolume) : 0.08;
    audio.volume = Math.max(0, Math.min(1, startVol));
    volSlider.value = audio.volume;

    function playTrack(idx, autoPlay) {
        trackIdx = (idx + tracks.length) % tracks.length;
        const t = tracks[trackIdx];
        audio.src = t.file;
        if (autoPlay) {
            audio.play().then(() => {
                stateDot.classList.remove('paused');
            }).catch(() => {
                stateDot.classList.add('paused');
            });
        }
    }

    function toggleAudio() {
        if (audio.paused) {
            audio.play().then(() => stateDot.classList.remove('paused')).catch(() => {});
        } else {
            audio.pause();
            stateDot.classList.add('paused');
        }
    }

    volSlider.addEventListener('input', () => {
        audio.volume = Number(volSlider.value);
        if (audio.paused && audio.volume > 0) {
            toggleAudio();
        }
    });

    audio.addEventListener('ended', () => playTrack(trackIdx + 1, true));

    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            toggleAudio();
        }
    });

    playTrack(0, musicCfg.autoplay !== false);
}

// Bottom-Center Loading Progress Bar
const statusEl  = document.getElementById('load-status');
const percentEl = document.getElementById('load-percent');
const fillEl    = document.getElementById('progress-fill');

function setProgress(pct, label) {
    if (pct !== null && pct !== undefined) {
        const clamped = Math.max(0, Math.min(100, Math.round(pct)));
        fillEl.style.width = `${clamped}%`;
        percentEl.textContent = `${clamped}%`;
    }
    if (label) statusEl.textContent = label;
}

window.addEventListener('message', (e) => {
    const d = e.data;
    if (!d || !d.eventName) return;

    if (d.eventName === 'loadProgress') {
        setProgress((d.loadFraction || 0) * 100);
    } else if (d.eventName === 'startInitFunctionOrder') {
        setProgress(null, tr('Initializing %s systems...', d.type || 'core'));
    } else if (d.eventName === 'initFunctionInvoking') {
        setProgress(null, tr('Loading %s...', d.name || 'resources'));
    } else if (d.eventName === 'startDataFileEntries') {
        setProgress(null, tr('Mounting map & vehicle assets...'));
    } else if (d.eventName === 'performMapLoadFunction') {
        setProgress(null, tr('Streaming world geometry...'));
    }
});
