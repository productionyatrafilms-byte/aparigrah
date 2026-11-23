// index page — exit animation: when a card is clicked all the cards stack and slide off to the left,
// then the browser goes to the card's page (see the "Exit" block in assets/css/index.css).
(function () {
    var leaving = false;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll("a.letter-card").forEach(function (card) {
        card.addEventListener("click", function (event) {
            playSound(topicAudio);
            if (reduceMotion || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
                return;
            }
            event.preventDefault();
            if (leaving) {
                return;
            }
            leaving = true;
            document.body.classList.add("is-exiting");
            window.setTimeout(function () {
                window.location.href = card.href;
            }, 1650);
        });
    });

    window.addEventListener("pageshow", function (event) {
        if (event.persisted) {
            leaving = false;
            document.body.classList.remove("is-exiting");
        }
    });
})();
