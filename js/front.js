// Banner Swiper
function initBannerSwiper() {
  new Swiper(".my-banner-swiper", {
    loop: false,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    speed: 800,
  });
}

// Advantages Swiper
let advantagesSwiper;

function initAdvantagesSwiper() {
  const screenWidth = window.innerWidth;

  // Уничтожаем старый экземпляр
  if (advantagesSwiper) {
    advantagesSwiper.destroy(true, true);
  }

  advantagesSwiper = new Swiper(".advantages-swiper", {
    direction: screenWidth > 1401 ? "vertical" : "horizontal",
    breakpoints: {
      1921: {
        height: 600,
        slidesPerView: 2,
        loop: false,
      },
      1401: {
        height: 400,
        slidesPerView: "auto",
        loop: false,
      },
      551: {
        slidesPerView: 1.1,
        spaceBetween: 20,
      },
      0: {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 5,
      },
    },
    spaceBetween: 20,
    navigation: {
      nextEl: ".advantages-swiper-next",
      prevEl: ".advantages-swiper-prev",
    },
  });
}

// About Swiper
function initAboutSwiper() {
  new Swiper(".about-swiper", {
    loop: false,
    navigation: {
      nextEl: ".about-swiper-next",
      prevEl: ".about-swiper-prev",
    },
    breakpoints: {
      1200: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      991: {
        slidesPerView: 1.3,
        spaceBetween: 20,
      },
      0: {
        slidesPerView: 1.1,
        spaceBetween: 5,
      },
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    speed: 800,
  });
}

// Видео поведение
function initVideoPlayer() {
  const video = document.querySelector(".laptop-video");
  const playButton = document.querySelector(".video-play-button");
  const playButtonText = playButton?.querySelector("span");
  const videoOverlay = document.querySelector(".video-overlay");

  if (!video || !playButton || !playButtonText || !videoOverlay) return;

  function updateVideoState() {
    if (video.paused && video.currentTime === 0) {
      video.style.filter = "blur(1px)";
      videoOverlay.style.display = "block";
      video.controls = false;
    } else if (video.paused) {
      video.style.filter = "none";
      videoOverlay.style.display = "none";
      video.controls = false;
    } else {
      video.style.filter = "none";
      videoOverlay.style.display = "none";
      video.controls = true;
    }
  }

  updateVideoState();

  video.addEventListener("play", () => {
    playButton.style.display = "none";
    video.style.filter = "none";
    videoOverlay.style.display = "none";
    video.controls = true;
  });

  video.addEventListener("pause", () => {
    playButton.style.display = "flex";
    updateVideoState();
    if (video.currentTime > 0) {
      playButtonText.textContent = "продолжить просмотр";
    }
  });

  playButton.addEventListener("click", () => {
    if (video.paused) {
      video.play();
    }
  });

  video.addEventListener("mouseenter", () => {
    if (!video.paused) video.controls = true;
  });

  video.addEventListener("mouseleave", () => {
    if (!video.paused) video.controls = false;
  });
}

// Главная инициализация
function initAll() {
  initBannerSwiper();
  initAdvantagesSwiper();
  initAboutSwiper();
  initVideoPlayer();

  // Переинициализация advantages swiper при изменении размера окна
  window.addEventListener("resize", () => {
    initAdvantagesSwiper();
  });
}

document.addEventListener("DOMContentLoaded", initAll);
