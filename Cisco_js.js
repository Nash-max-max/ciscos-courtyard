document.addEventListener("DOMContentLoaded", function () {
  // ----------------- Mobile Navigation -----------------
  const navLinks = document.querySelector(".nav-links");
  const burger = document.querySelector(".burger");

  burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // ----------------- Smooth Scroll -----------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        navLinks.classList.remove("active");
      }
    });
  });

  // ----------------- Gallery Slider -----------------
  let slideIndex = 0;
  const slides = document.querySelectorAll(".gallery-slider img");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.display = "none";
      slide.style.opacity = "0";
    });
    slides[index].style.display = "block";
    setTimeout(() => {
      slides[index].style.opacity = "1";
      slides[index].style.transition = "opacity 0.8s ease";
    }, 50);
  }

  function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  }

  function prevSlideFunc() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
  }

  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlideFunc);

  showSlide(slideIndex);
  setInterval(nextSlide, 4000); // auto-slide

  // ----------------- Reviews Carousel -----------------
  let reviewIndex = 0;
  const reviews = document.querySelectorAll(".review");

  function showReview(index) {
    reviews.forEach((review, i) => {
      review.classList.remove("active");
    });
    reviews[index].classList.add("active");
  }

  function nextReview() {
    reviewIndex = (reviewIndex + 1) % reviews.length;
    showReview(reviewIndex);
  }

  showReview(reviewIndex);
  setInterval(nextReview, 5000);
});
