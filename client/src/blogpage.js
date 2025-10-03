setTimeout(() => {
  document
    .getElementById("text")
    .classList.add("opacity-100", "translate-y-0");
}, 900);

setTimeout(() => {
  document
    .getElementById("cryptotext")
    .classList.add("opacity-100", "translate-y-0");
}, 900);

setTimeout(() => {
  document
    .getElementById("body")
    .classList.add("opacity-100", "translate-y-0");
}, 900);

  const swiper = new Swiper('.swiper', {
    slidesPerView: 2,   
    spaceBetween: 20,   
    centeredSlides: false,
    navigation: {
      prevEl: '.salam',
      nextEl: '.saam',
    },
    breakpoints: {
      640: {
        slidesPerView: 1, 
      },
      1024: {
        slidesPerView: 2, 
      },
      1280: {
        slidesPerView: 3, 
      }
    }
  });