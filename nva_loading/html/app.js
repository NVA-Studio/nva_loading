const cfg = typeof LoadingConfig !== 'undefined' ? LoadingConfig : {};

if (cfg.accentColor) {
    document.documentElement.style.setProperty('--accent', cfg.accentColor);
    document.documentElement.style.setProperty('--accent-soft', `${cfg.accentColor}29`);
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
const bgCfg = cfg.background || {};
const slideshowEl = document.getElementById('bg-slideshow');
const videoEl = document.getElementById('bg-video');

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

// Left Column: News & Staff
const newsEl = document.getElementById('news-list');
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
    newsEl.appendChild(card);
});

const staffEl = document.getElementById('staff-list');
(cfg.staff || []).forEach((s) => {
    const row = document.createElement('div');
    row.className = 'staff-row';
    row.innerHTML = `
        <span class="staff-name">${s.name}</span>
        <span class="staff-badge" style="color:${s.color || '#38bdf8'};border-color:${s.color || '#38bdf8'}55">${s.role}</span>
    `;
    staffEl.appendChild(row);
});

// Right Column: Keybinds
const bindsEl = document.getElementById('binds-list');
(cfg.keybinds || []).forEach((b) => {
    const row = document.createElement('div');
    row.className = 'bind-row';
    row.innerHTML = `
        <span class="bind-action">${b.action}</span>
        <span class="bind-key">${b.key}</span>
    `;
    bindsEl.appendChild(row);
});

// Music Player with Timeline & -20 dB Default Volume
const musicCfg   = cfg.music || {};
const musicCard  = document.getElementById('music-card');
const audio      = document.getElementById('audio-player');
const btnPlay    = document.getElementById('btn-play');
const iconPlay   = document.getElementById('icon-play');
const btnPrev    = document.getElementById('btn-prev');
const btnNext    = document.getElementById('btn-next');
const volSlider  = document.getElementById('vol-slider');
const seekSlider = document.getElementById('seek-slider');
const timeCur    = document.getElementById('time-cur');
const timeDur    = document.getElementById('time-dur');
const titleEl    = document.getElementById('track-title');
const artistEl   = document.getElementById('track-artist');

const PLAY_SVG  = '<path d="M8 5v14l11-7z"/>';
const PAUSE_SVG = '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>';

function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
}

const tracks = Array.isArray(musicCfg.tracks) ? musicCfg.tracks : [];
let trackIndex = 0;

if (!musicCfg.enabled) {
    musicCard.classList.add('hidden');
} else if (tracks.length > 0) {
    const startVol = musicCfg.defaultVolume !== undefined ? Number(musicCfg.defaultVolume) : 0.08;
    audio.volume = Math.max(0, Math.min(1, startVol));
    volSlider.value = audio.volume;

    function loadTrack(idx, autoPlay) {
        trackIndex = (idx + tracks.length) % tracks.length;
        const t = tracks[trackIndex];
        titleEl.textContent = t.title || 'Unknown Track';
        artistEl.textContent = t.artist || '';
        audio.src = t.file;
        seekSlider.value = 0;
        timeCur.textContent = '0:00';
        timeDur.textContent = '0:00';

        if (autoPlay) {
            audio.play().then(() => { iconPlay.innerHTML = PAUSE_SVG; }).catch(() => { iconPlay.innerHTML = PLAY_SVG; });
        }
    }

    function togglePlay() {
        if (audio.paused) {
            audio.play().then(() => { iconPlay.innerHTML = PAUSE_SVG; }).catch(() => {});
        } else {
            audio.pause();
            iconPlay.innerHTML = PLAY_SVG;
        }
    }

    audio.addEventListener('loadedmetadata', () => {
        timeDur.textContent = fmtTime(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
        if (audio.duration > 0) {
            seekSlider.value = (audio.currentTime / audio.duration) * 100;
            timeCur.textContent = fmtTime(audio.currentTime);
        }
    });

    seekSlider.addEventListener('input', () => {
        if (audio.duration > 0) {
            audio.currentTime = (Number(seekSlider.value) / 100) * audio.duration;
        }
    });

    btnPlay.addEventListener('click', togglePlay);
    btnPrev.addEventListener('click', () => loadTrack(trackIndex - 1, true));
    btnNext.addEventListener('click', () => loadTrack(trackIndex + 1, true));
    audio.addEventListener('ended', () => loadTrack(trackIndex + 1, true));
    volSlider.addEventListener('input', () => { audio.volume = Number(volSlider.value); });

    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            togglePlay();
        }
    });

    loadTrack(0, musicCfg.autoplay !== false);
}

// Circular Progress Ring
const ringFill  = document.getElementById('ring-fill');
const percentEl = document.getElementById('load-percent');
const statusEl  = document.getElementById('load-status');
const CIRCUMFERENCE = 2 * Math.PI * 18; // ~113.1

function setProgress(pct, label) {
    if (pct !== null && pct !== undefined) {
        const clamped = Math.max(0, Math.min(100, Math.round(pct)));
        ringFill.style.strokeDashoffset = String(CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE);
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
        setProgress(null, `Initializing ${d.type || 'core'} systems...`);
    } else if (d.eventName === 'initFunctionInvoking') {
        setProgress(null, `Loading ${d.name || 'resources'}...`);
    } else if (d.eventName === 'startDataFileEntries') {
        setProgress(null, 'Mounting map & vehicle assets...');
    } else if (d.eventName === 'performMapLoadFunction') {
        setProgress(null, 'Streaming world geometry...');
    }
});
