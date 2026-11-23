// Side menu — the slider's next arrow, on the left edge of every page, opens a panel with a link to each point.
// The labels are the index card texts from data.js (data-text="index.card1" ...), so they follow the language toggle.
(function () {
    var stage = document.querySelector(".stage");
    var currentPage = (window.location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";

    // The index page (the cards) and the pranam page (the ending) have no side menu.
    if (!stage || currentPage === "index" || currentPage === "pranam") {
        return;
    }

    var points = [
        { letter: "A", page: "define", id: "index.card1" },
        { letter: "N", page: "needs", id: "index.card2" },
        { letter: "C", page: "cons", id: "index.card3" },
        { letter: "P", page: "pros", id: "index.card4" },
        { letter: "W", page: "ways", id: "index.card5" },
        { letter: "E", page: "examples", id: "index.card6" }
    ];

    function languageGroup(id) {
        return '<span class="english"></span><span class="hindi"></span><span class="gujrati"></span>';
    }

    // Button, placed on the stage so it scales with the artwork.
    var button = document.createElement("button");
    button.className = "nav-button";
    button.type = "button";
    button.setAttribute("aria-label", "Open menu");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "navPanel");
    button.innerHTML = '<img src="./assets/images/arrow.png" alt="">';
    stage.appendChild(button);

    // Backdrop and panel, placed on the body so they cover the whole window.
    var backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";

    var panel = document.createElement("nav");
    panel.className = "nav-panel";
    panel.id = "navPanel";
    panel.setAttribute("aria-label", "Points");
    panel.setAttribute("inert", "");

    var items = points.map(function (point) {
        var current = point.page === currentPage;
        return '<li><a class="nav-link' + (current ? " is-current" : "") + '" href="./' + point.page + '.html"' +
            (current ? ' aria-current="page"' : "") + '>' +
            '<span class="nav-letter">' + point.letter + '</span>' +
            '<span class="nav-label" data-text="' + point.id + '">' + languageGroup() + '</span>' +
            "</a></li>";
    }).join("");

    panel.innerHTML =
        '<div class="nav-panel-head">' +
        '<button class="nav-close" type="button" aria-label="Close menu"><img src="./assets/images/needs-cross.png" alt=""></button>' +
        "</div>" +
        '<ul class="nav-list">' + items + "</ul>";

    document.body.appendChild(backdrop);
    document.body.appendChild(panel);

    var closeButton = panel.querySelector(".nav-close");

    function openMenu() {
        document.body.classList.add("is-nav-open");
        panel.removeAttribute("inert");
        button.setAttribute("aria-expanded", "true");
        playSound(popAudio);
        closeButton.focus({ preventScroll: true });
    }

    function closeMenu() {
        document.body.classList.remove("is-nav-open");
        panel.setAttribute("inert", "");
        button.setAttribute("aria-expanded", "false");
        button.focus({ preventScroll: true });
    }

    button.addEventListener("click", openMenu);

    closeButton.addEventListener("click", function () {
        playSound(popAudio);
        closeMenu();
    });

    backdrop.addEventListener("click", closeMenu);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && document.body.classList.contains("is-nav-open")) {
            closeMenu();
        }
    });

    // A link plays the topic sound and then opens the page; the link to the current page just closes the menu.
    panel.querySelectorAll(".nav-link").forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (event.ctrlKey || event.metaKey || event.shiftKey) {
                return;
            }
            event.preventDefault();
            if (link.classList.contains("is-current")) {
                playSound(topicAudio);
                closeMenu();
                return;
            }
            playSoundThenNavigate(topicAudio, link.getAttribute("href"), 250);
        });
    });

    // The new spans exist now, so show only the chosen language.
    if (typeof val === "function") {
        val(sessionStorage.getItem("lang") || "English");
    }
})();
