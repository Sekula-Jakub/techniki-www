async function wczytajPlan() {
    const odpowiedz = await fetch("data/plan.json");
    const plan = await odpowiedz.json();

    const tresc = document.getElementById("plan-tresc");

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