function szkicWykresu(p) {
    let dane = [];

    p.setup = function () {
        p.createCanvas(1000, 300);

        p.loadJSON("data/samoloty.json", function (wynik) {
            dane = wynik;
        });
    };

    p.draw = function () {
        p.background(255);
        p.textAlign(p.CENTER);
        p.textSize(12);

        let maks = 1;

        for (let i = 0; i < dane.length; i++) {
            if (dane[i].samoloty > maks) {
                maks = dane[i].samoloty;
            }
        }

        let szerokosc = p.width / dane.length;

        for (let i = 0; i < dane.length; i++) {
            let wysokosc = (dane[i].samoloty / maks) * 200;
            let x = i * szerokosc;

            p.fill("#bfc7d0");
            p.stroke("#002060");
            p.rect(x + 5, 250 - wysokosc, szerokosc - 10, wysokosc);

            p.noStroke();
            p.fill("#002060");

            p.text(dane[i].samoloty, x + szerokosc / 2, 240 - wysokosc);
            p.text(dane[i].godzina, x + szerokosc / 2, 270);
        }
    };
}

new p5(szkicWykresu, "wykres");