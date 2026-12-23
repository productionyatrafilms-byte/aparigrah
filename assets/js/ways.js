// ways page — photo cards are stacked; next slides the front card off to the bottom-left (fading), previous plays it in reverse (see ways.css). The text cross-fades in place.
// Down arrow = next slide, up arrow = previous slide.
(function () {
    if (!document.querySelector(".text-swiper")) {
        return;
    }

    var sliderOptions = {
        direction: "vertical",
        slidesPerView: 1,
        speed: 600,
        effect: "slide",
        loop: false,
        grabCursor: true,
        touchRatio: 1,
        resistance: true,
        resistanceRatio: 0.85
    };

    var textSwiper = new Swiper(".text-swiper", {
        effect: "fade",
        fadeEffect: { crossFade: true },
        speed: 500,
        allowTouchMove: false
    });

    var imageSwiper = new Swiper(".image-swiper", Object.assign({}, sliderOptions, {
        keyboard: {
            enabled: true,
            onlyInViewport: true
        },
        navigation: {
            nextEl: ".btn-next",
            prevEl: ".btn-prev"
        }
    }));

    imageSwiper.controller.control = textSwiper;

    function stackCards() {
        imageSwiper.slides.forEach(function (slide, index) {
            slide.classList.toggle("is-gone", index < imageSwiper.activeIndex);
        });
    }

    bindSlideVideos(imageSwiper);

    imageSwiper.on("slideChange", function () {
        playSound(swiperAudio);
        stackCards();
    });
    stackCards();
})();
