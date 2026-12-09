
export function getRules(data) {

    const clock = document.querySelector('#clock');
    const status = document.querySelector('#status');
    const refresh = document.querySelector('#refresh');

    const radios = document.querySelectorAll('input[name="lesson"]');

    let selectedRules = data.h45.rules;

    // Aktuális idő megjelenítése
    function updateClock() {
        const now = new Date();

        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');

        clock.textContent = `${hours}:${minutes}`;

        return `${hours}:${minutes}`;
    }

    // Órarend ellenőrzése
    function render() {

        const currentTime = updateClock();

        const currentLesson = selectedRules.find(rule =>
            currentTime >= rule.from && currentTime < rule.to
        );

        const nextLesson = selectedRules.find(rule =>
            rule.from > currentTime
        );

        if (currentLesson) {

            status.innerHTML = `
                Óra van.
                A <span>${currentLesson.id}. óra</span>
                ${currentLesson.to}-ig tart.
            `;

        } else if (nextLesson) {

            status.innerHTML = `
                Szünet van.
                A <span>${nextLesson.id}. óra</span>
                következik:
                <span>${nextLesson.from}</span>-tól.
            `;

        } else {

            status.textContent = 'A tanításnak vége!';

        }
    }

    // Rádiógombok kezelése
    radios.forEach(radio => {

        radio.addEventListener('change', () => {

            selectedRules = data[radio.value].rules;

            render();

        });

    });

    // Frissítés gomb
    refresh.addEventListener('click', render);

    // Automatikus frissítés
    render();

    setInterval(render, 1000);

}
