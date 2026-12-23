// Vertical Swiper — define page. The image strip and the text strip move together.
function initDefineSlider() {
    if (!document.querySelector(".text-swiper")) {
        return;
    }

    const sliderOptions = {
        direction: "vertical",
        slidesPerView: 1,
        speed: 600,
        effect: "slide",
        loop: false,
        grabCursor: true,
        touchRatio: 1,
        resistance: true,
        resistanceRatio: 0.85,
    };

    const textSwiper = new Swiper(".text-swiper", sliderOptions);

    const imageSwiper = new Swiper(".image-swiper", Object.assign({}, sliderOptions, {
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },
        navigation: {
            nextEl: ".btn-next",
            prevEl: ".btn-prev",
        },
    }));

    imageSwiper.controller.control = textSwiper;
    textSwiper.controller.control = imageSwiper;

    bindSlideVideos(imageSwiper);

    imageSwiper.on("slideChange", function () {
        playSound(swiperAudio);
    });
}

initDefineSlider();
