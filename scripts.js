/* ================= MUSIC PLAYER ================= */

const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");

const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
const musicThumbnail = document.getElementById("musicThumbnail");

let isPlaying = false;
let currentTrack = 0;

const songs = [
  {
    title: "Saath",
    artist: "FAADU: A Love Story",
    src: "/assets/Musics/Saath.mp3",
    img: "/assets/musicThumbnails/Saath.jpg"
  },
  {
    title: "Aasma Aasma",
    artist: "Do Deewane Seher Mein",
    src: "/assets/Musics/Aasma-Aasma.mp3",
    img: "/assets/musicThumbnails/Aasma-Aasma.jpg"
  },
  {
    title: "Arikil Ini Njaan Varaam",
    artist: "Adam Joan",
    src: "/assets/Musics/arikil-ini-njaan-varaam.mp3",
    img: "/assets/musicThumbnails/arikil-ini-njaan-varaam.jpg"
  },
  {
    title: "Din Dhalay",
    artist: "Bayaan",
    src: "/assets/Musics/Din-Dhalay.mp3",
    img: "/assets/musicThumbnails/Din-Dhalay.jpg"
  },
  {
    title: "Jugraafiya",
    artist: "Super 30",
    src: "/assets/Musics/Jugraafiya.mp3",
    img: "/assets/musicThumbnails/Jugraafiya.jpg"
  },
];

function loadSong(index, autoplay = false) {
  const song = songs[index];
  if (!song) return;

  audio.src = song.src;
  trackTitle.textContent = song.title;
  trackArtist.textContent = song.artist;
  musicThumbnail.style.backgroundImage = `url('${song.img}')`;

  audio.load();

  audio.onloadedmetadata = () => {
    if (autoplay) playSong();
  };
}

function playSong() {
  audio.play();
  playBtn.textContent = "❚❚";
  isPlaying = true;
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶";
  isPlaying = false;
}

playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % songs.length;
  loadSong(currentTrack, true);
});

prevBtn.addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + songs.length) % songs.length;
  loadSong(currentTrack, true);
});

audio.addEventListener("ended", () => {
  nextBtn.click();
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const progress = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = `${progress}%`;
});

// Initial load
loadSong(currentTrack);

/* ================= BACKGROUND SWITCH ================= */

const nextImageBtn = document.getElementById("nextImageBtn");

const backgrounds = [
  "assets/backgrounds/1.jpg",
  "assets/backgrounds/2.jpg",
  "assets/backgrounds/3.jpg",
  "assets/backgrounds/4.jpg",
  "assets/backgrounds/5.jpg",
  "assets/backgrounds/6.jpg",
  "assets/backgrounds/7.jpg",
  "assets/backgrounds/8.jpg",
  "assets/backgrounds/9.jpg",
  "assets/backgrounds/10.jpg",
  "assets/backgrounds/11.jpg",
];

let currentBg = 0;

if (nextImageBtn) {
  nextImageBtn.addEventListener("click", () => {
    currentBg = (currentBg + 1) % backgrounds.length;
    document.body.style.backgroundImage = `url('${backgrounds[currentBg]}')`;
  });
}

/* ================= PORTRAIT SLIDESHOW ================= */

const portraits = [
  "assets/backgrounds/she.jpg",
  "assets/backgrounds/she1.jpg",
  "assets/backgrounds/she2.jpg",
  "assets/backgrounds/she3.jpg",
  "assets/backgrounds/she4.jpg",
  "assets/backgrounds/she5.jpg",
  "assets/backgrounds/she6.jpg",
  "assets/backgrounds/she7.jpg",
  "assets/backgrounds/she8.jpg",
  "assets/backgrounds/she9.jpg",
  "assets/backgrounds/she10.jpg",
  "assets/backgrounds/she11.jpg",
  "assets/backgrounds/she12.jpg"
];

const slide = document.getElementById("portraitSlide");
let portraitIndex = Math.floor(Math.random() * portraits.length);

if (slide) {
  slide.style.backgroundImage = `url('${portraits[portraitIndex]}')`;

  function changePortrait() {
    slide.style.opacity = "0";

    setTimeout(() => {
      portraitIndex = (portraitIndex + 1) % portraits.length;
      slide.style.backgroundImage = `url('${portraits[portraitIndex]}')`;
      slide.style.opacity = "1";
    }, 400);
  }

  setInterval(changePortrait, 3500);
}



/* ================= LANDSCAPE SLIDESHOW ================= */

const landscapes = [
  "assets/backgrounds/landscapes/1.jpg",
  "assets/backgrounds/landscapes/2.jpg",
  "assets/backgrounds/landscapes/3.jpg",
  "assets/backgrounds/landscapes/4.jpg",
  "assets/backgrounds/landscapes/5.jpg",
];

const landscapeSlide = document.getElementById("landscapeSlide");
let landscapeIndex = Math.floor(Math.random() * landscapes.length);

if (landscapeSlide) {
  landscapeSlide.style.backgroundImage = `url('${landscapes[landscapeIndex]}')`;

  function changeLandscape() {
    landscapeSlide.style.opacity = "0";

    setTimeout(() => {
      landscapeIndex = (landscapeIndex + 1) % landscapes.length;
      landscapeSlide.style.backgroundImage = `url('${landscapes[landscapeIndex]}')`;
      landscapeSlide.style.opacity = "1";
    }, 400);
  }

  setInterval(changeLandscape, 4200);
}
