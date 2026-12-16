
document.addEventListener("DOMContentLoaded", function () {

    // Aktuális dátum
    const today = new Date();

    const currentDay = today.getDate();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // December = 11
    const isDecember = currentMonth === 11;

    // Az összes adventi ablak kiválasztása
    const days = document.querySelectorAll(".calendar-grid .day");

    // Évenként külön mentjük a kinyitott ablakokat
    const storageKey = `advent-calendar-${currentYear}`;

    // Korábban kinyitott ablakok betöltése
    let openedDays = [];

    try {
        openedDays = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        if (!Array.isArray(openedDays)) {
            openedDays = [];
        }
    } catch (error) {
        openedDays = [];
    }

    // Végigmegyünk mind a 24 ablakon
    days.forEach(function (day) {

        // Az ablak sorszámának lekérése
        const dayClass = Array.from(day.classList)
            .find(className => /^day-\d+$/.test(className));

        if (!dayClass) return;

        const dayNumber = Number(
            dayClass.replace("day-", "")
        );

        // Az ablak checkboxa
        const checkbox = day.querySelector(
            'input[type="checkbox"]'
        );

        if (!checkbox) return;

        // Ellenőrizzük, hogy az ablak nyitható-e
        const isUnlocked =
            isDecember && dayNumber <= currentDay;

        if (isUnlocked) {

            // Aktuális vagy korábbi nap: engedélyezés
            checkbox.disabled = false;

            day.classList.remove("is-locked");

            // Korábban kinyitott ablak visszaállítása
            checkbox.checked = openedDays.includes(dayNumber);

        } else {

            // Jövőbeli nap: letiltás
            checkbox.disabled = true;

            day.classList.add("is-locked");

            // Biztonság kedvéért ne maradjon kipipálva
            checkbox.checked = false;
        }

        // Állapot mentése minden változtatáskor
        checkbox.addEventListener("change", function () {

            if (!isUnlocked) {
                checkbox.checked = false;
                return;
            }

            if (checkbox.checked) {

                if (!openedDays.includes(dayNumber)) {
                    openedDays.push(dayNumber);
                }

            } else {

                openedDays = openedDays.filter(
                    number => number !== dayNumber
                );

            }

            localStorage.setItem(
                storageKey,
                JSON.stringify(openedDays)
            );

        });

    });

});


//dementor
function showGhost() {
    const ghost = document.createElement("img");

    ghost.src = "dementor.png";
    ghost.classList.add("ghost-animation");

    document.body.appendChild(ghost);

    ghost.addEventListener("animationend", () => {
        ghost.remove();
    });
}

document.querySelector(".day-13 input").addEventListener("change", function() {
    if (this.checked) {
        showGhost();
    }
});




const secretMessages = [
    "HÉ TE, BAJSZOS SRÁC",
    "IGEN, HOZZÁD BESZÉLEK",
    "MOST NINCS ITT A DRÁGÁD, EZÉRT EZ MARADJON SZIGORÚAN KETTŐNK KÖZT",
    "DE MUTATOK NEKED EGY SZUPER TITKOS KÉPET, AMIRŐL NEM SZABAD KIDERÜLNIE, HOGY LÁTTAD",
    "ELŐRE SZÓLOK CSAKIS SAJÁT FELELŐSSÉGRE. HA KÉSZEN ÁLLSZ, NYOMD MEG A NAGY PIROS GOMBOT"
];

let secretTimer;

function startSecretMessages() {

    clearTimeout(secretTimer);

    const popup = document.getElementById("secretPopup");
    const text = document.getElementById("secretText");
    const button = document.getElementById("secretButton");
    const secretImage = document.getElementById("secretImagePopup");

    // Alaphelyzet
    button.style.display = "none";
    popup.style.display = "flex";
    secretImage.style.display = "none";

    let index = 0;

    function showNextMessage() {

        text.style.animation = "none";
        void text.offsetWidth;
        text.style.animation = "textAppear 0.6s ease";

        text.textContent = secretMessages[index];

        index++;

        if (index < secretMessages.length) {
            secretTimer = setTimeout(showNextMessage, 4500);
        } else {
            button.style.display = "inline-block";
        }
    }

    showNextMessage();

    // Piros gomb: titkos kép megnyitása
    button.onclick = function(event) {
        event.stopPropagation();

        clearTimeout(secretTimer);

        popup.style.display = "none";
        secretImage.style.display = "flex";
    };
}


// KIZÁRÓLAG A 15-ÖS ABLAK FIGYELÉSE
document.addEventListener("DOMContentLoaded", function() {

    const day15 = document.querySelector(".day-15 input");

    const secretImage = document.getElementById("secretImagePopup");
    const closeButton = document.getElementById("closeSecretImage");

    // 15-ös ablak megnyitása
    if (day15) {
        day15.addEventListener("change", function() {

            if (this.checked) {
                startSecretMessages();
            } else {
                clearTimeout(secretTimer);
                document.getElementById("secretPopup").style.display = "none";
                secretImage.style.display = "none";
            }

        });
    }

    // Kép bezárása az X gombbal
    if (closeButton) {
        closeButton.addEventListener("click", function(event) {
            event.stopPropagation();
            secretImage.style.display = "none";
        });
    }

    // Kép bezárása Escape billentyűvel
    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            secretImage.style.display = "none";
        }

    });

});

//16
const shadowLink = document.getElementById("shadowLink");
const spotlightTitle = document.getElementById("spotlightTitle");

let spotlightActive = false;

shadowLink.addEventListener("click", function(event) {

    if (!spotlightActive) {
        // Első kattintás: sötétítés bekapcsolása
        event.preventDefault();

        document.body.classList.add("spotlight-active");
        spotlightTitle.classList.add("spotlight-title");

        spotlightActive = true;

    } else {
        // Második kattintás: eredeti link megnyitása
        document.body.classList.remove("spotlight-active");
        spotlightTitle.classList.remove("spotlight-title");

        spotlightActive = false;
    }

});
