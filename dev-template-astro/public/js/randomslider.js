document.addEventListener('DOMContentLoaded', function () {
  // Function to shuffle an array
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  // Shuffle the order of slides
  var swiperWrapper = document.querySelector('.swiper-wrapper');
  var slides = Array.from(swiperWrapper.children);
  shuffleArray(slides);

  // Remove existing slides from swiper container
  swiperWrapper.innerHTML = '';

  // Append shuffled slides to swiper container
  slides.forEach(function (slide) {
    swiperWrapper.appendChild(slide);
  });

  // Initialize Swiper using mySwiper.js
  var script = document.createElement('script');
  script.src = '../js/myswiper.js';
  document.head.appendChild(script);
});