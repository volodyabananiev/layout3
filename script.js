let buttonMore = document.querySelector(".button-show-all");
let buttonText = document.querySelector(".button-show-all__text");
let list = document.querySelector(".brands-list");
let items = list.querySelectorAll(".brands-list__item");
let slides = document.querySelectorAll(".slide");
let pagination = document.querySelector(".pagination");

function updateVisibility() {
  let width = window.innerWidth;
  const numToShow = width >= 1016 ? 8 : 6;
  const numToShowMob = width < 768 ? 11 : numToShow;

  items.forEach((item, index) => {
    if (index < numToShow) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });

  items.forEach((item, index) => {
    if (index < numToShowMob) {
      item.classList.remove("hidden");
      buttonMore.classList.add("hidden");
      slides.forEach((slides) => {
        slides.classList.add("swiper-slide");
        pagination.classList.remove("hidden");
      });
    } else {
      item.classList.add("hidden");
      buttonMore.classList.remove("hidden");
      slides.forEach((slides) => {
        slides.classList.remove("swiper-slide");
        pagination.classList.add("hidden");
      });
    }
  });
  buttonText.textContent = "Показать все";
}

buttonMore.addEventListener("click", function () {
  if (items[10].classList.contains("hidden")) {
    items.forEach((item) => {
      item.classList.remove("hidden");
    });
    buttonText.textContent = "Скрыть";
  } else {
    updateVisibility();
  }
});

let swiper = undefined;

function initSwiper() {
  const screenWidth = window.innerWidth;
  if (screenWidth < 768) {
    if (swiper === undefined) {
      swiper = new Swiper(".swiper", {
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
      });
    }
  } else {
    if (swiper !== undefined) {
      swiper.destroy(true, true);
      swiper = undefined;
    }
  }
}

initSwiper();
updateVisibility();

window.addEventListener("resize", updateVisibility);
window.addEventListener("resize", initSwiper);
