// Initialize all sliders
document.addEventListener("DOMContentLoaded", function () {
  // ===== Main Banner Slider =====
  const mainBannerSwiper = new Swiper(".banner", {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },
    speed: 800,
    on: {
      init: function () {
        const activeSlide = this.slides[this.activeIndex];
        const bgUrl = activeSlide.getAttribute("data-background");
        activeSlide.style.backgroundImage = `linear-gradient(45deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 100%), url(${bgUrl})`;
      },
      slideChange: function () {
        const activeSlide = this.slides[this.activeIndex];
        const bgUrl = activeSlide.getAttribute("data-background");
        activeSlide.style.backgroundImage = `linear-gradient(45deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 100%), url(${bgUrl})`;
      },
    },
  });

  // Preload banner images
  function preloadBannerImages() {
    const slides = document.querySelectorAll(".banner .swiper-slide");
    slides.forEach((slide) => {
      const bgUrl = slide.getAttribute("data-background");
      const img = new Image();
      img.src = bgUrl;
    });
  }
  preloadBannerImages();

  // ===== Learners Viewing Slider =====
  const learnersViewingSwiper = new Swiper(".learners-viewing-swiper", {
    slidesPerView: 1,
    spaceBetween: 15,
    navigation: {
      nextEl: ".learners-viewing-next",
      prevEl: ".learners-viewing-prev",
    },
    breakpoints: {
      576: {
        slidesPerView: 2,
        spaceBetween: 15,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 15,
      },
      992: {
        slidesPerView: 4,
        spaceBetween: 15,
      },
    },
    on: {
      init: function () {
        this.navigation.prevEl.classList.add("swiper-button-disabled");
      },
      reachBeginning: function () {
        this.navigation.prevEl.classList.add("swiper-button-disabled");
      },
      reachEnd: function () {
        this.navigation.nextEl.classList.add("swiper-button-disabled");
      },
      fromEdge: function () {
        this.navigation.prevEl.classList.remove("swiper-button-disabled");
        this.navigation.nextEl.classList.remove("swiper-button-disabled");
      },
    },
  });
});