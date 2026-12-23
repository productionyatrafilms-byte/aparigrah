// cons page — horizontal Swiper; each card also scales and fades while it slides (see cons.css), text uses a cross-fade.
(function () {
    if (!document.querySelector(".photo-swiper")) {
        return;
    }

    const textSwiper = new Swiper(".copy-swiper", {
        effect: "fade",
        fadeEffect: { crossFade: true },
        speed: 800,
        allowTouchMove: false,
    });

    const photoSwiper = new Swiper(".photo-swiper", {
        direction: "horizontal",
        speed: 800,
        loop: false,
        grabCursor: true,
        touchRatio: 1,
        resistance: true,
        resistanceRatio: 0.85,
        slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: "70.83%",
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },
        navigation: {
            nextEl: ".btn-next",
            prevEl: ".btn-prev",
        },
    });

    bindSlideVideos(photoSwiper);

    photoSwiper.on("slideChange", function () {
        playSound(swiperAudio);
        textSwiper.slideTo(photoSwiper.activeIndex);
    });
})();
