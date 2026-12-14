function bereken() {
    let start = Number(document.getElementById("start").value);
    let eind = Number(document.getElementById("eind").value);
    let totaal = 0;

    for (let i = start; i <= eind; i++) {
        totaal += i;
    }

    document.getElementById("resultaat").textContent = `Het totaal van ${start} t/m ${eind} = ${totaal}`;
}

document.getElementById("bereken").addEventListener("click", bereken);
