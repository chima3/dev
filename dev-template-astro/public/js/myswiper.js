document.addEventListener('DOMContentLoaded', function () {
  var swiperWrapper = document.getElementById('swiper-wrapper');

  var swiper = new Swiper('.slider1', {
    slidesPerView: 2,
    speed: 10000,
    loop: true,
    allowTouchMove: false,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
      reverseDirection: true,
    },
  });
});