//cwiczenie 2

const stan = {
    elementy: [
        { nazwa: 'Catan', gracze: 4, wypozyczenia: 12 },
        { nazwa: 'Dixit', gracze: 6, wypozyczenia: 7 },
        { nazwa: 'Azul', gracze: 4, wypozyczenia: 15 },
        { nazwa: 'Carcassonne', gracze: 5, wypozyczenia: 9 },
        { nazwa: 'Splendor', gracze: 4, wypozyczenia: 4 },
        { nazwa: 'Codenames', gracze: 8, wypozyczenia: 11 },
        { nazwa: 'Wsiąść do pociągu', gracze: 5, wypozyczenia: 6 },
        { nazwa: 'Patchwork', gracze: 2, wypozyczenia: 3 }
    ],
    odwrocone: false
};

const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');
const przyciskOdwroc = document.querySelector('#odwroc');

function render() {
    lista.replaceChildren();

    const widok = [...stan.elementy];
    widok.sort((a, b) => a.nazwa.localeCompare(b.nazwa, 'pl'));
    //widok.sort((a, b) => b.wypozyczenia - a.wypozyczenia);

    if (stan.odwrocone) {
        widok.reverse();
    }

    for (const el of widok) {
        const li = document.createElement('li');

        const strong = document.createElement('strong');
        strong.textContent = el.nazwa;

        const meta = document.createElement('span');
        meta.className = 'meta';
        meta.textContent = ` (gracze: ${el.gracze}, wypożyczenia: ${el.wypozyczenia})`;

        li.append(strong, meta);
        lista.append(li);
    }

    licznik.textContent = `Elementów: ${stan.elementy.length}`;
}

if (przyciskOdwroc) {
    przyciskOdwroc.addEventListener('click', () => {
        stan.odwrocone = !stan.odwrocone;
        render();
    });
}


//cwiczenie 3

const MIN_ZNAKOW = 3;
const MAX_GRACZY = 10;

const form = document.querySelector('#formularz');
const blad = document.querySelector('#blad');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const nazwa = fd.get('nazwa').trim();
    const gracze = Number(fd.get('gracze'));

    if(nazwa.length < MIN_ZNAKOW) {
        blad.textContent = 'Nazwa za krótka.';
        return;
    }

    if(!Number.isInteger(gracze) || gracze < 1 || gracze > MAX_GRACZY) {
        blad.textContent = `Podal liczbę od 1 do ${MAX_GRACZY}`;
        return;
    }

    stan.elementy.push({nazwa, gracze, wypozyczenia: 0});
    blad.textContent = '';
    form.reset();
    form.elements.nazwa.focus();
    render();
});

render();