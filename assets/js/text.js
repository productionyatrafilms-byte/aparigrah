// Fills the page text from assets/js/data.js.
// Every group of text in the HTML is a wrapper with data-text="<id>" holding a .english, a .hindi and a .gujrati span.
// The id points at an entry of APARIGRAHA_DATA.pages.<page>, and all three languages are written from that entry,
// so editing the English, Hindi or Gujarati in data.js changes the page.
(function () {
    var data = window.APARIGRAHA_DATA;
    if (!data) {
        return;
    }

    var page = (window.location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
    var texts = data.pages[page] || [];

    // Ids are looked up on this page, in the shared texts and in the other pages (the side menu reuses the index card texts).
    var byId = {};
    Object.keys(data.pages).forEach(function (name) {
        data.pages[name].forEach(function (item) {
            byId[item.id] = item;
        });
    });
    (data.common || []).forEach(function (item) {
        byId[item.id] = item;
    });
    texts.forEach(function (item) {
        byId[item.id] = item;
    });

    // Replaces the text of a span, keeping a nested .slide-copy-note element (ways, slide 4) and turning "\n" into <br>.
    function fill(element, text, noteText) {
        var note = element.querySelector(".slide-copy-note");
        Array.prototype.slice.call(element.childNodes).forEach(function (node) {
            if (node !== note) {
                element.removeChild(node);
            }
        });

        text.split("\n").forEach(function (line, index) {
            if (index > 0) {
                element.insertBefore(document.createElement("br"), note);
            }
            element.insertBefore(document.createTextNode(line), note);
        });

        if (note && noteText) {
            note.textContent = noteText;
        }
    }

    document.querySelectorAll("[data-text]").forEach(function (group) {
        var item = byId[group.getAttribute("data-text")];
        if (!item) {
            return;
        }

        [["english", "en"], ["hindi", "hi"], ["gujrati", "gj"]].forEach(function (pair) {
            var span = group.querySelector("." + pair[0]);
            if (span) {
                fill(span, item[pair[1]], item.note ? item.note[pair[1]] : "");
            }
        });
    });
})();
