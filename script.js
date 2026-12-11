const slides = Array.from(document.querySelectorAll(".slide"));
const slideCount = document.querySelector("#slide-count");
const progressBar = document.querySelector("#progress-bar");
const previousButton = document.querySelector("[data-prev]");
const nextButtons = document.querySelectorAll("[data-next]");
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
