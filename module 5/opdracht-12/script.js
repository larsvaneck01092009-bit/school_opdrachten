function speelSpel() {
    const geheim = Math.floor(Math.random() * 100) + 1;
    let geraden = false;
    let pogingen = 0;

    while (!geraden) {
        let gok = Number(prompt("Raad een getal van 1 t/m 100:"));

        if (!Number.isInteger(gok) || gok < 1 || gok > 100) {
            alert("Voer een heel getal van 1 t/m 100 in.");
            continue;
        }

        pogingen++;

        if (gok > geheim) {
            alert("Te hoog!");
        } else if (gok < geheim) {
            alert("Te laag!");
        } else {
            geraden = true;
            document.getElementById("resultaat").textContent =
                `Gefeliciteerd! Je had ${pogingen} pogingen nodig.`;
        }
    }
}

document.getElementById("start-spel").addEventListener("click", speelSpel);
