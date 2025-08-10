document.addEventListener('DOMContentLoaded', function () {
    var swiperWrapper2 = document.getElementById('swiper-wrapper2');
  
    var swiper2 = new Swiper('.slider2', {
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