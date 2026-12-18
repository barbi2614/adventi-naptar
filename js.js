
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

    // Véletlenszerű hely a képernyőn
function movePigeon() {

    if (!pigeonActive) return;

    const maxX = window.innerWidth - pigeon.offsetWidth;
    const maxY = window.innerHeight - pigeon.offsetHeight;

    const randomX = Math.random() * Math.max(0, maxX);
    const randomY = Math.random() * Math.max(0, maxY);

    pigeonContainer.style.left = randomX + "px";
    pigeonContainer.style.top = randomY + "px";

    // Véletlenszerű tükrözés, hogy változzon a repülés iránya
    pigeon.style.transform = Math.random() > 0.5
        ? "scaleX(-1)"
        : "scaleX(1)";

    // Új hely 0,8–1,5 másodperc múlva
    moveTimer = setTimeout(movePigeon, 950 + Math.random() * 1250);
}

// Ablak kinyitása
day17Checkbox.addEventListener("change", function () {

    clearTimeout(pigeonTimer);
    clearTimeout(moveTimer);

    if (this.checked) {

        pigeonClicks = 0;
        pigeonActive = false;

        pigeonPopup.style.display = "none";

        pigeonTimer = setTimeout(() => {
            launchPigeon();
        }, 500);

    } else {

        pigeonActive = false;
        pigeonContainer.style.display = "none";
    }
});

// Galamb megjelenése
function launchPigeon() {

    if (!day17Checkbox.checked || pigeonClicks >= 17) return;

    pigeonActive = true;

    pigeonContainer.style.display = "block";

    // Kezdő pozíció
    pigeonContainer.style.left =
        Math.random() * Math.max(0, window.innerWidth - pigeon.offsetWidth) + "px";

    pigeonContainer.style.top =
        Math.random() * Math.max(0, window.innerHeight - pigeon.offsetHeight) + "px";

    movePigeon();
}

// Galambra kattintás
pigeon.addEventListener("click", function (event) {

    event.preventDefault();

    if (!pigeonActive) return;

    pigeonActive = false;

    clearTimeout(moveTimer);

    pigeonClicks++;

    pigeonContainer.style.display = "none";

    if (pigeonClicks >= 17) {

        pigeonPopup.style.display = "flex";

    } else {

        pigeonTimer = setTimeout(() => {
            launchPigeon();
        }, 1500);

    }
});

// Popup bezárása
closePigeonPopup.addEventListener("click", function () {
    pigeonPopup.style.display = "none";
});

// Ablakméret változásakor is maradjon a képernyőn
window.addEventListener("resize", function () {

    if (pigeonActive) {
        movePigeon();
    }
});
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

        // Véletlenszerű hely a képernyőn
function movePigeon() {

    if (!pigeonActive) return;

    const maxX = window.innerWidth - pigeon.offsetWidth;
    const maxY = window.innerHeight - pigeon.offsetHeight;

    const randomX = Math.random() * Math.max(0, maxX);
    const randomY = Math.random() * Math.max(0, maxY);

    pigeonContainer.style.left = randomX + "px";
    pigeonContainer.style.top = randomY + "px";

    // Véletlenszerű tükrözés, hogy változzon a repülés iránya
    pigeon.style.transform = Math.random() > 0.5
        ? "scaleX(-1)"
        : "scaleX(1)";

    // Új hely 0,8–1,5 másodperc múlva
    moveTimer = setTimeout(movePigeon, 950 + Math.random() * 1250);
}

// Ablak kinyitása
day17Checkbox.addEventListener("change", function () {

    clearTimeout(pigeonTimer);
    clearTimeout(moveTimer);

    if (this.checked) {

        pigeonClicks = 0;
        pigeonActive = false;

        pigeonPopup.style.display = "none";

        pigeonTimer = setTimeout(() => {
            launchPigeon();
        }, 500);

    } else {

        pigeonActive = false;
        pigeonContainer.style.display = "none";
    }
});

// Galamb megjelenése
function launchPigeon() {

    if (!day17Checkbox.checked || pigeonClicks >= 17) return;

    pigeonActive = true;

    pigeonContainer.style.display = "block";

    // Kezdő pozíció
    pigeonContainer.style.left =
        Math.random() * Math.max(0, window.innerWidth - pigeon.offsetWidth) + "px";

    pigeonContainer.style.top =
        Math.random() * Math.max(0, window.innerHeight - pigeon.offsetHeight) + "px";

    movePigeon();
}

// Galambra kattintás
pigeon.addEventListener("click", function (event) {

    event.preventDefault();

    if (!pigeonActive) return;

    pigeonActive = false;

    clearTimeout(moveTimer);

    pigeonClicks++;

    pigeonContainer.style.display = "none";

    if (pigeonClicks >= 17) {

        pigeonPopup.style.display = "flex";

    } else {

        pigeonTimer = setTimeout(() => {
            launchPigeon();
        }, 1500);

    }
});

// Popup bezárása
closePigeonPopup.addEventListener("click", function () {
    pigeonPopup.style.display = "none";
});

// Ablakméret változásakor is maradjon a képernyőn
window.addEventListener("resize", function () {

    if (pigeonActive) {
        movePigeon();
    }
});

        spotlightActive = false;
    }

});
