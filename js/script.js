// const scrollreveal = require("./scrollreveal");

document.addEventListener("DOMContentLoaded", () => {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  // Nav open / close
  const body = document.querySelector("body");
  const navMenu = body.querySelector(".menu-content");
  const navOpenBtn = body.querySelector(".navOpen-btn");
  const navCloseBtn = navMenu ? navMenu.querySelector(".navClose-btn") : null;

  if (navMenu && navOpenBtn) {
    navOpenBtn.addEventListener("click", () => {
      navMenu.classList.add("open");
      body.style.overflowY = "hidden";
    });
  }

  if (navMenu && navCloseBtn) {
    navCloseBtn.addEventListener("click", () => {
      navMenu.classList.remove("open");
      body.style.overflowY = "scroll";
    });
  }

  // Scroll handler
  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const header = document.querySelector("header");
    if (header) {
      if (scrollY > 5) header.classList.add("header-active");
      else header.classList.remove("header-active");
    }

    // Scroll up button
    const scrollUpBtn = document.querySelector(".scrollUp-btn");
    if (scrollUpBtn) {
      if (scrollY > 250) scrollUpBtn.classList.add("scrollUpBtn-active");
      else scrollUpBtn.classList.remove("scrollUpBtn-active");
    }

    // Nav link indicator
    const sections = document.querySelectorAll("section[id]");

sections.forEach(section => {
  const sectionHeight = section.offsetHeight;
  const sectionTop = section.offsetTop - 60;

  const navId = document.querySelector(`.menu-content a[href*="#${section.id}"]`);

  if (!navId) return;

  if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
    navId.classList.add("active-navlink");
  } else {
    navId.classList.remove("active-navlink");
  }

  navId.addEventListener("click", () =>{
     navMenu.classList.remove("open");
      body.style.overflowY = "scroll";
  })

});
  });
  
});

// Scroll Reveal Animation
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2500,
  delay: 400,
})
sr.reveal(` .section-subtitle, .section-title, .section-description, .brand-img, .testimonial, .newsletter, .logo-content, .newsletter-input, .newsletter-mediaIcon, .footer-content, .footer-links`, {interval: 100,})

sr.reveal(`.about-imageContent, .menu-items`, {origin: 'left'})
sr.reveal(`.about-details, .time-table`, {origin: 'right'})