const container = document.querySelector(".container"),
  musicImg = container.querySelector(".img-area img"),
  musicName = container.querySelector(".song-details .name"),
  musicArtist = container.querySelector(".song-details .artist"),
  playPauseBtn = container.querySelector("#play"),
  prevBtn = container.querySelector("#prev"),
  nextBtn = container.querySelector("#next"),
  mainAudio = container.querySelector("#main-audio"),
  progressArea = container.querySelector(".progress-area"),
  progressBar = progressArea.querySelector(".progress-bar"),
  repeatBtn = container.querySelector("#repeat-music");

let musicIndex = 0;
let isPlaying = false;
window.addEventListener("load", () => {
  loadMusic(musicIndex);
});

const loadMusic = (indexNum) => {
  musicName.innerHTML = allMusic[indexNum].name;
  musicImg.src = allMusic[indexNum].img;
  mainAudio.src = allMusic[indexNum].src;
};
const playMusic = () => {
  isPlaying = true;
  playPauseBtn.innerHTML = "pause";
  mainAudio.play();
};

const pauseMusic = () => {
  isPlaying = false;
  playPauseBtn.innerHTML = "play_arrow";
  mainAudio.pause();
};
playPauseBtn.addEventListener("click", () => {
  isPlaying ? pauseMusic() : playMusic();
});

const nextMusic = () => {
  musicIndex++;
  musicIndex > allMusic.length - 1
    ? (musicIndex = 0)
    : (musicIndex = musicIndex);
  loadMusic(musicIndex);
  playMusic();
};
nextBtn.addEventListener("click", () => {
  nextMusic();
  playMusic();
});

const prevMusic = () => {
  musicIndex--;
  musicIndex < 0
    ? (musicIndex = allMusic.length - 1)
    : (musicIndex = musicIndex);
  loadMusic(musicIndex);
  playMusic();
};
prevBtn.addEventListener("click", () => {
  prevMusic();
  playMusic();
});

const repeatMusic = () => {
  let getText = repeatBtn.innerHTML;
  switch (getText) {
    case "repeat":
      repeatBtn.innerHTML = "repeat_one";
      repeatBtn.setAttribute("title", "Song looped");
      break;
    case "repeat_one":
      repeatBtn.innerHTML = "shuffle";
      repeatBtn.setAttribute("title", "Shuffle");
      break;
    case "shuffle":
      repeatBtn.innerHTML = "repeat";
      repeatBtn.setAttribute("title", "Playlist looped");
      break;
  }
};
repeatBtn.addEventListener("click", () => {
  repeatMusic();
});

mainAudio.addEventListener("ended", () => {
  let getText = repeatBtn.innerHTML;

  switch (getText) {
    case "repeat":
      nextMusic();
      break;
    case "repeat_one":
      mainAudio.currentTime = 0;
      loadMusic(musicIndex);
      playMusic();
      break;
    case "shuffle":
      let randomNum = Math.floor(Math.random() * allMusic.length);
      do {
        let randomNum = Math.floor(Math.random() * allMusic.length);
      } while (musicIndex == randomNum);
      {
        musicIndex = randomNum;
        loadMusic(musicIndex);
        playMusic();
        break;
      }
  }
});

mainAudio.addEventListener("timeupdate", (e) => {
  const currentTime = e.target.currentTime;
  const dutation = e.target.duration;

  let progressWidth = (currentTime / dutation) * 100;
  progressBar.style.width = `${progressWidth}%`;

  let musicCurrentTime = container.querySelector(".current-time"),
    musicDutation = container.querySelector(".total-duration");

  mainAudio.addEventListener("loadeddata", () => {
    const interval = setInterval(() => {
      const _elapsed = mainAudio.currentTime;
      musicCurrentTime.innerHTML = formatTime(_elapsed);
    }, 1000);
    const _duration = mainAudio.duration;
    musicDutation.innerHTML = formatTime(_duration);
    mainAudio.addEventListener("ended", () => {
      clearInterval(interval);
    });
  });
});

progressArea.addEventListener("click", (e) => {
  let progressWidth = progressArea.clientWidth;
  let clickedOffsetX = e.offsetX;
  let songDuration = mainAudio.duration;
  mainAudio.currentTime = (clickedOffsetX / progressWidth) * songDuration;
  playMusic();
});

const formatTime = (time) => {
  if (time && !isNaN(time)) {
    const minutes =
      Math.floor(time / 60) < 10
        ? `0${Math.floor(time / 60)}`
        : Math.floor(time / 60);
    const seconds =
      Math.floor(time % 60) < 10
        ? `0${Math.floor(time % 60)}`
        : Math.floor(time % 60);
    const hours = Math.floor(time / 3600);
    return `${hours}:${minutes}:${seconds}`;
  }
  return "00:00";
};
// playlist
const openBtn = document.getElementById("shuffle-music");
const closeBtn = container.querySelector("#close-btn");
const playlist = container.querySelector("#playlist");

const showPlaylist = () => {
  playlist.classList.add("active");
};
openBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showPlaylist();
});
const hidePlaylist = () => {
  playlist.classList.remove("active");
};
closeBtn.addEventListener("click", () => {
  hidePlaylist();
});

window.addEventListener("click", () => {
  if (playlist.classList.contains("active")) {
    hidePlaylist();
  }
});