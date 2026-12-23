// examples page — vertical Swiper for the photos and the name caption, moved together by the < > arrows.
(function () {
    if (!document.querySelector(".photo-swiper")) {
        return;
    }

    const textSwiper = new Swiper(".copy-swiper", {
        direction: "vertical",
        slidesPerView: 1,
        speed: 600,
        allowTouchMove: false,
    });

    const photoSwiper = new Swiper(".photo-swiper", {
        direction: "vertical",
        slidesPerView: 1,
        speed: 600,
        loop: false,
        grabCursor: true,
        touchRatio: 1,
        resistance: true,
        resistanceRatio: 0.85,
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },
        navigation: {
            nextEl: ".btn-next",
            prevEl: ".btn-prev",
        },
    });

    // Examples is the last point: the arrow to the Pranam page appears on its last slide only.
    var pranamArrow = document.querySelector(".pranam-arrow");

    function updatePranamArrow() {
        if (pranamArrow) {
            pranamArrow.classList.toggle("is-visible", photoSwiper.isEnd);
        }
    }

    bindSlideVideos(photoSwiper);

    photoSwiper.on("slideChange", function () {
        playSound(swiperAudio);
        textSwiper.slideTo(photoSwiper.activeIndex);
        updatePranamArrow();
    });
    updatePranamArrow();
})();
