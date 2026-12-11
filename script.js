const slides = Array.from(document.querySelectorAll(".slide"));
const slideCount = document.querySelector("#slide-count");
const progressBar = document.querySelector("#progress-bar");
const previousButton = document.querySelector("[data-prev]");
const nextButtons = document.querySelectorAll("[data-next]");
const fullscreenButton = document.querySelector("[data-fullscreen]");
const fullscreenStatus = document.querySelector("#fullscreen-status");
let currentIndex = 0;

function showSlide(index) {
  const nextIndex = Math.max(0, Math.min(index, slides.length - 1));
  currentIndex = nextIndex;
  slides[nextIndex].scrollIntoView({ behavior: "smooth", block: "start" });
  updateControls();
}

function updateControls() {
  const number = String(currentIndex + 1).padStart(2, "0");
  const total = String(slides.length).padStart(2, "0");
  slideCount.textContent = `${number} / ${total}`;
  progressBar.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;
  previousButton.disabled = currentIndex === 0;
  nextButtons.forEach((button) => {
    button.disabled = currentIndex === slides.length - 1;
  });
}

nextButtons.forEach((button) => {
  button.addEventListener("click", () => showSlide(currentIndex + 1));
});

previousButton.addEventListener("click", () => showSlide(currentIndex - 1));
document.querySelector("[data-first]").addEventListener("click", () => showSlide(0));

function updateFullscreenControl() {
  const isFullscreen = document.fullscreenElement !== null;
  fullscreenButton.setAttribute("aria-label", isFullscreen ? "Exit fullscreen mode" : "Enter fullscreen mode");
  fullscreenButton.querySelector("span").textContent = isFullscreen ? "Exit fullscreen" : "Fullscreen";
  fullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
  fullscreenStatus.hidden = true;
  fullscreenStatus.textContent = "";
}

fullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
    }
  } catch (error) {
    fullscreenStatus.textContent = "Fullscreen is unavailable. Try your browser’s fullscreen control.";
    fullscreenStatus.hidden = false;
    console.error("Could not change fullscreen mode.", error);
  }
});

document.addEventListener("fullscreenchange", updateFullscreenControl);

if (!document.fullscreenEnabled) {
  fullscreenButton.disabled = true;
  fullscreenStatus.textContent = "Fullscreen is not supported by this browser.";
  fullscreenStatus.hidden = false;
}

const slideObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        currentIndex = slides.indexOf(entry.target);
        updateControls();
      }
    });
  },
  { threshold: 0.6 },
);

slides.forEach((slide) => slideObserver.observe(slide));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "PageDown") {
    event.preventDefault();
    showSlide(currentIndex + 1);
  } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    showSlide(currentIndex - 1);
  }
});

updateControls();
