async function wczytajPlan() {
    let odpowiedz = await fetch("data/plan.json");
    let plan = await odpowiedz.json();

    let tresc = document.getElementById("plan-tresc");

    plan.forEach(pozycja => {
        tresc.innerHTML += `
            <tr>
                <td>${pozycja.godzina}</td>
                <td>${pozycja.wydarzenie}</td>
                <td>${pozycja.gdzie}</td>
            </tr>
        `;
    });
}

wczytajPlan();