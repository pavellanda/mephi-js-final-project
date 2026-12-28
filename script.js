const slides = [
  {
    city: "Rostov-on-Don, LCD admiral",
    area: "81 m2",
    time: "3.5 months",
    cost: "Upon request",
    imageAlt: "Rostov-on-Don, LCD admiral",
  },
  {
    city: "Sochi Thieves",
    area: "105 m2",
    time: "4 months",
    cost: "Upon request",
    imageAlt: "Sochi Thieves",
  },
  {
    city: "Rostov-on-Don, Patriotic",
    area: "93 m2",
    time: "3 months",
    cost: "Upon request",
    imageAlt: "Rostov-on-Don, Patriotic",
  },
];

const images = document.querySelectorAll(".slider__image");
const links = document.querySelectorAll(".slider__link");
const dots = document.querySelectorAll(".slider-controls__dot");
const prevButton = document.querySelector(".slider-controls__arrow_prev");
const nextButton = document.querySelector(".slider-controls__arrow_next");
const fields = {
  city: document.querySelector('[data-field="city"]'),
  area: document.querySelector('[data-field="area"]'),
  time: document.querySelector('[data-field="time"]'),
  cost: document.querySelector('[data-field="cost"]'),
};

let currentIndex = 0;

function setActiveState(elements, activeClass, index) {
  elements.forEach((element, elementIndex) => {
    const isActive = elementIndex === index;
    element.classList.toggle(activeClass, isActive);

    if (element.hasAttribute("aria-selected")) {
      element.setAttribute("aria-selected", String(isActive));
    }
  });
}

function updateSlideInfo(index) {
  const slide = slides[index];

  fields.city.textContent = slide.city;
  fields.area.textContent = slide.area;
  fields.time.textContent = slide.time;
  fields.cost.textContent = slide.cost;
  images[index].alt = slide.imageAlt;
}

function setSlide(index) {
  currentIndex = (index + slides.length) % slides.length;

  setActiveState(images, "slider__image_active", currentIndex);
  setActiveState(links, "slider__link_active", currentIndex);
  setActiveState(dots, "slider-controls__dot_active", currentIndex);
  updateSlideInfo(currentIndex);
}

function showNextSlide() {
  setSlide(currentIndex + 1);
}

function showPrevSlide() {
  setSlide(currentIndex - 1);
}

prevButton.addEventListener("click", showPrevSlide);
nextButton.addEventListener("click", showNextSlide);

links.forEach((link) => {
  link.addEventListener("click", () => {
    setSlide(Number(link.dataset.index));
  });
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    setSlide(Number(dot.dataset.index));
  });
});
