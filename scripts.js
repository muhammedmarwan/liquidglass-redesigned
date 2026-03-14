/* ================================================================
   LIQUID GLASS TEMPLATE — Scripts
   ================================================================ */

/* ── Background switcher ────────────────────────────────────── */

const bgLayer = document.getElementById("bgLayer");

const backgrounds = [
  "assets/backgrounds/flowers.jpg",
  "assets/backgrounds/1.jpg",
  "assets/backgrounds/2.jpg",
  "assets/backgrounds/3.jpg",
  "assets/backgrounds/4.jpg",
  "assets/backgrounds/5.jpg",
  "assets/backgrounds/6.jpg",
  "assets/backgrounds/7.jpg",
];

let currentBg = 0;

function setBg(index) {
  if (!bgLayer) return;
  bgLayer.style.backgroundImage = `url('${backgrounds[index]}')`;
}

setBg(0);

// Auto-rotate background every 10s
setInterval(() => {
  currentBg = (currentBg + 1) % backgrounds.length;
  setBg(currentBg);
}, 10000);

/* ── Music Player ───────────────────────────────────────────── */

const songs = [
  {
    title: "Saath",
    artist: "FAADU: A Love Story",
    src: "assets/Musics/Saath.mp3",
    img: "assets/musicThumbnails/Saath.jpg",
  },
  {
    title: "Aasma Aasma",
    artist: "Do Deewane Seher Mein",
    src: "assets/Musics/Aasma-Aasma.mp3",
    img: "assets/musicThumbnails/Aasma-Aasma.jpg",
  },
  {
    title: "Arikil Ini Njaan Varaam",
    artist: "Adam Joan",
    src: "assets/Musics/arikil-ini-njaan-varaam.mp3",
    img: "assets/musicThumbnails/arikil-ini-njaan-varaam.jpg",
  },
  {
    title: "Din Dhalay",
    artist: "Bayaan",
    src: "assets/Musics/Din-Dhalay.mp3",
    img: "assets/musicThumbnails/Din-Dhalay.jpg",
  },
  {
    title: "Jugraafiya",
    artist: "Super 30",
    src: "assets/Musics/Jugraafiya.mp3",
    img: "assets/musicThumbnails/Jugraafiya.jpg",
  },
];

const audio        = document.getElementById("playerAudio");
const playBtn      = document.getElementById("playSong");
const prevBtn      = document.getElementById("prevSong");
const nextBtn      = document.getElementById("nextSong");
const playerTitle  = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerArt    = document.getElementById("playerArt");
const playerBg     = document.getElementById("playerBg");
const playerProg   = document.getElementById("playerProgress");
const playerTrack  = document.getElementById("playerProgressTrack");
const playIcon     = document.getElementById("playIcon");
const volBtn       = document.getElementById("volBtn");

let currentTrack = 0;
let isPlaying    = false;
let isMuted      = false;

const playIconSVG  = `<polygon points="5 3 19 12 5 21 5 3" fill="rgba(0,0,0,0.7)"/>`;
const pauseIconSVG = `<rect x="6" y="4" width="4" height="16" fill="rgba(0,0,0,0.7)"/><rect x="14" y="4" width="4" height="16" fill="rgba(0,0,0,0.7)"/>`;

function loadSong(index, autoplay = false) {
  const song = songs[index];
  if (!song) return;

  if (audio) audio.src = song.src;
  if (playerTitle)  playerTitle.textContent  = song.title;
  if (playerArtist) playerArtist.textContent = song.artist;
  if (playerArt)    playerArt.style.backgroundImage    = `url('${song.img}')`;
  if (playerBg)     playerBg.style.backgroundImage     = `url('${song.img}')`;
  if (audio) audio.load();

  if (audio) {
    audio.onloadedmetadata = () => {
      if (autoplay) playSong();
    };
  }
}

function playSong() {
  if (!audio) return;
  audio.play().catch(() => {});
  if (playIcon) playIcon.innerHTML = pauseIconSVG;
  isPlaying = true;
}

function pauseSong() {
  if (!audio) return;
  audio.pause();
  if (playIcon) playIcon.innerHTML = playIconSVG;
  isPlaying = false;
}

if (playBtn) {
  playBtn.addEventListener("click", () => {
    isPlaying ? pauseSong() : playSong();
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    currentTrack = (currentTrack + 1) % songs.length;
    loadSong(currentTrack, isPlaying);
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    currentTrack = (currentTrack - 1 + songs.length) % songs.length;
    loadSong(currentTrack, isPlaying);
  });
}

if (audio) {
  audio.addEventListener("ended", () => {
    currentTrack = (currentTrack + 1) % songs.length;
    loadSong(currentTrack, true);
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration || !playerProg) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    playerProg.style.width = `${pct}%`;
  });
}

// Seek on click
if (playerTrack && audio) {
  playerTrack.addEventListener("click", (e) => {
    const rect = playerTrack.getBoundingClientRect();
    const pct  = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pct * audio.duration;
  });
}

// Mute toggle
if (volBtn && audio) {
  const volIconEl = document.getElementById("volIcon");
  const mutePathSVG = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="none" stroke="white" stroke-width="2"/><line x1="23" y1="9" x2="17" y2="15" stroke="white" stroke-width="2"/><line x1="17" y1="9" x2="23" y2="15" stroke="white" stroke-width="2"/>`;

  volBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    audio.muted = isMuted;
    if (volIconEl) volIconEl.innerHTML = isMuted ? mutePathSVG : `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>`;
  });
}

// Load initial track
loadSong(currentTrack);

/* ── Dismiss notification card ──────────────────────────────── */

const notifClose = document.getElementById("notifClose");
const notifCard  = document.getElementById("notifCard");

if (notifClose && notifCard) {
  notifClose.addEventListener("click", () => {
    notifCard.style.opacity    = "0";
    notifCard.style.transform  = "scale(0.92)";
    notifCard.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    setTimeout(() => { notifCard.style.display = "none"; }, 300);
  });
}

/* ── Glass Toggle wires body bg ─────────────────────────────── */

const glassToggle = document.getElementById("glassToggle");

if (glassToggle) {
  glassToggle.addEventListener("change", () => {
    // When toggled off, reduce BG brightness
    const overlay = document.querySelector(".bg-overlay");
    if (overlay) {
      overlay.style.backdropFilter = glassToggle.checked ? "" : "brightness(0.4)";
    }
  });
}

/* ── Hero CTA ───────────────────────────────────────────────── */

const heroPrimary = document.getElementById("heroPrimary");
if (heroPrimary) {
  heroPrimary.addEventListener("click", () => {
    // Download the liquid-glass.css file
    const a = document.createElement("a");
    a.href = "liquid-glass.css";
    a.download = "liquid-glass.css";
    a.click();
  });
}

/* ── Search filter ──────────────────────────────────────────── */

const searchInput = document.getElementById("searchInput");
const searchItems = document.querySelectorAll(".search-result-item");

if (searchInput && searchItems.length) {
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase();
    searchItems.forEach((item) => {
      const text = item.querySelector(".glass-text").textContent.toLowerCase();
      item.style.display = text.includes(q) ? "" : "none";
    });
  });
}

