new Swiper('.card-wrapper', {
  loop: true,
  spaceBetween: 30,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets:true
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },

  },
});



const deskNav = document.getElementById("desk-nav");
const hamburgerNav = document.getElementById("hamburger-nav");

function updateNav() {
    const scrolled = window.scrollY > 10;
    deskNav.classList.toggle("scrolled", scrolled);
    hamburgerNav.classList.toggle("scrolled", scrolled);
}

updateNav();
window.addEventListener("scroll", updateNav, { passive: true });

function toggleMenu() {
    document.querySelector('.hamburger-icon').classList.toggle('open');
    document.querySelector('.menu-links').classList.toggle('open');
}