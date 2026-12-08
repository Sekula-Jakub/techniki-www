const KROK = 5;
const MAX = KROK * 10;

const stan = {licznik: 0};

const wartosc = document.querySelector('#wartosc');

const przyciskMinus = document.querySelector('#minus');
const przyciskPlus = document.querySelector('#plus');
const przyciskZeruj = document.querySelector('#zeruj');

const akapit = document.querySelector('#info');

function render() {
    wartosc.textContent = stan.licznik;

    przyciskMinus.disabled = stan.licznik <= 0;
    przyciskPlus.disabled = stan.licznik >= MAX;

    wartosc.classList.toggle('max', stan.licznik >= MAX);
}

przyciskMinus.addEventListener('click', e => {
    stan.licznik -= KROK;
    render();
});

przyciskPlus.addEventListener('click', e => {
    stan.licznik += KROK;
    render();
});

przyciskZeruj.addEventListener('click', e => {
    stan.licznik = 0;
    render();
});

render();