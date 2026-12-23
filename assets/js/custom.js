
// language change js
let currentLang = sessionStorage.getItem("lang");
if (!currentLang) {
    val("English");
} else {
    val(currentLang);
}

function val(selectedLang) {
    sessionStorage.setItem("lang", selectedLang);

    let English = document.getElementById("en");
    let Hindi = document.getElementById("hi");
    let Gujrati = document.getElementById("gu");

    if (selectedLang === "English") {

        document.getElementById("body");
        $(".english").show();
        $(".hindi, .gujrati").hide();

        English.checked = true;
        Hindi.checked = false;
        Gujrati.checked = false;
    }

    if (selectedLang === "Hindi") {
        document.getElementById("body");
        $(".hindi").show();
        $(".english, .gujrati").hide();
        English.checked = false;
        Hindi.checked = true;
        Gujrati.checked = false;
    }

    if (selectedLang === "Gujrati") {
        document.getElementById("body");
        $(".gujrati").show();
        $(".english, .hindi").hide();
        English.checked = false;
        Hindi.checked = false;
        Gujrati.checked = true;
    }
}

// ---------- Sounds ----------
// One Audio object per sound, restarted on every play.
function playSound(audio) {
    try {
        audio.currentTime = 0;
        var attempt = audio.play();
        if (attempt !== undefined) {
            attempt.catch(function () { });
        }
    } catch (error) { }
}

// Leaving the page on the click would cut the sound off, so navigation waits a moment.
function playSoundThenNavigate(audio, href, delayMs) {
    playSound(audio);
    setTimeout(function () {
        window.location.href = href;
    }, delayMs || 150);
}

var topicAudio = new Audio("./assets/audio/topic.mp3");
var popAudio = new Audio("./assets/audio/pop.mp3");
var swiperAudio = new Audio("./assets/audio/swiper.mp3");

// Language toggle: only on a real click of E / H / G.
var langAudio = {
    English: new Audio("./assets/audio/Eng.mpeg"),
    Hindi: new Audio("./assets/audio/Hin.mpeg"),
    Gujrati: new Audio("./assets/audio/Guj.mpeg")
};
document.querySelectorAll('#language input[type="radio"]').forEach(function (input) {
    input.addEventListener("click", function () {
        playSound(langAudio[input.value]);
    });
});

// Home and back buttons: pop, then follow the link.
document.querySelectorAll(".back-button, .home-button, .home-pill").forEach(function (button) {
    button.addEventListener("click", function (event) {
        var href = button.getAttribute("href");
        if (href && !(event.ctrlKey || event.metaKey || event.shiftKey)) {
            event.preventDefault();
            playSoundThenNavigate(popAudio, href);
        } else {
            playSound(popAudio);
        }
    });
});

/* Only the video on the active slide preloads and plays; the others are paused with preload none. */
function bindSlideVideos(swiper) {
    function update() {
        swiper.slides.forEach(function (slide, index) {
            var video = slide.querySelector("video");
            if (!video) {
                return;
            }
            if (index === swiper.activeIndex) {
                video.preload = "auto";
                video.muted = true;
                var attempt = video.play();
                if (attempt !== undefined) {
                    attempt.catch(function () { });
                }
            } else {
                video.preload = "none";
                video.pause();
            }
        });
    }

    swiper.on("slideChange", update);
    update();
}
