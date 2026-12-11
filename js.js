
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

    });

});
