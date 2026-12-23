// needs page — vertical Swiper. The photo swiper drives the label and caption swipers.
// Slide 1 is the Mahavir quote (image + quote only); the stage gets .is-quote-slide while it is showing.
// Slides 2-9 are a small quiz: the arrows stay locked until the green check is clicked on that slide.
// The red cross plays the wrong sound and keeps (or puts) the slide locked.
(function () {
    if (!document.querySelector(".photo-swiper")) {
        return;
    }

    const sliderOptions = {
        direction: "vertical",
        slidesPerView: 1,
        speed: 600,
        effect: "slide",
        loop: false,
    };

    const labelSwiper = new Swiper(".label-swiper", Object.assign({}, sliderOptions, {
        allowTouchMove: false,
    }));

    const captionSwiper = new Swiper(".caption-swiper", Object.assign({}, sliderOptions, {
        allowTouchMove: false,
    }));

    const photoSwiper = new Swiper(".photo-swiper", Object.assign({}, sliderOptions, {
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
        controller: {
            control: [labelSwiper, captionSwiper],
        },
    }));

    const stage = document.querySelector(".stage");

    function updateQuoteSlide() {
        stage.classList.toggle("is-quote-slide", photoSwiper.activeIndex === 0);
    }

    const correctSound = new Audio("./assets/audio/correct.mp3");
    const wrongSound = new Audio("./assets/audio/wrong.mp3");
    correctSound.preload = "auto";
    wrongSound.preload = "auto";

    const checkButton = document.querySelector(".icon-check");
    const crossButton = document.querySelector(".icon-cross");
    const arrowButtons = document.querySelectorAll(".btn-next, .btn-prev");

    // Slides the visitor has answered correctly. The quote slide (index 0) needs no answer.
    const solved = new Set([0]);

    function playSound(sound) {
        sound.currentTime = 0;
        const attempt = sound.play();
        if (attempt !== undefined) {
            attempt.catch(function () { });
        }
    }

    function applyLock() {
        const locked = !solved.has(photoSwiper.activeIndex);
        photoSwiper.allowSlideNext = !locked;
        photoSwiper.allowSlidePrev = !locked;
        arrowButtons.forEach(function (arrow) {
            arrow.classList.toggle("is-locked", locked);
        });
        stage.classList.toggle("is-awaiting-answer", locked);
    }

    checkButton.addEventListener("click", function () {
        solved.add(photoSwiper.activeIndex);
        playSound(correctSound);
        checkButton.animate({ scale: [1, 1.25, 1] }, { duration: 450, easing: "ease-out" });
        applyLock();
    });

    crossButton.addEventListener("click", function () {
        solved.delete(photoSwiper.activeIndex);
        playSound(wrongSound);
        crossButton.animate({ rotate: ["0deg", "-14deg", "12deg", "-8deg", "5deg", "0deg"] }, { duration: 450, easing: "ease-in-out" });
        applyLock();
    });

    bindSlideVideos(photoSwiper);

    photoSwiper.on("slideChange", function () {
        playSound(swiperAudio);
        updateQuoteSlide();
        applyLock();
    });
    updateQuoteSlide();
    applyLock();
})();
