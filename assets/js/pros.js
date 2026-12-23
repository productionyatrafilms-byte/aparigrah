// pros page — horizontal Swiper for the photos, fading Swiper for the text.
(function () {
    if (!document.querySelector(".photo-swiper")) {
        return;
    }

    const textSwiper = new Swiper(".copy-swiper", {
        effect: "fade",
        fadeEffect: { crossFade: true },
        speed: 600,
        allowTouchMove: false,
    });

    const photoSwiper = new Swiper(".photo-swiper", {
        direction: "horizontal",
        speed: 600,
        loop: false,
        grabCursor: true,
        touchRatio: 1,
        resistance: true,
        resistanceRatio: 0.85,
        slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: "11.4583%",
        slideToClickedSlide: true,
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
