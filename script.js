
let inputUtente = document.querySelectorAll("input")

let inputForm = document.getElementById ("answers-form")

let buttonSubmit = document.getElementById ("btn")

let paragrafo = document.getElementById ("message")

let numeriRandom = document.querySelectorAll("li")

let contoRovesciaOutput = document.getElementById("countdown")

const istruzioni = document.getElementById ("instructions")

// funzione per calcolare il numero
function generatoreNumeriRandom (min, max) {

    return Math.floor (Math.random() * (max - min + 1)) + min;
}


function arrayNumeri (numeroMin, numeroMax, numeroDiVolte) {


    let array = [];

// ciclo per la ripetizione 
    for (let i = 0; i < numeroDiVolte; i++) {
            let nuovoNumeroArray = generatoreNumeriRandom (numeroMin, numeroMax);

        if (array.includes(nuovoNumeroArray)) {
            continue
        } else {
            array.push(nuovoNumeroArray);
        }
    }
    return array;
}
let conto = 30;


// TIMER
function decrementa() {
    contoRovesciaOutput.innerText = conto;
    conto--;
 
        if (conto < 0) {
            contoRovesciaOutput.style.display = "none";
            istruzioni.style.display = "none";
            numeriRandom.forEach(li => li.style.display = "none")
            inputForm.classList.remove("d-none");
            inputForm.style.display = "block";
        }
}


 setInterval(decrementa, 1000);
  let numeriGenerati = [];


for (let i = 0; i < numeriRandom.length; i++) {
    let numero = generatoreNumeriRandom(1, 50);
    numeriGenerati.push(numero);  
    numeriRandom[i].innerText = numero;
}


inputForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let numeriIndovinati = 0;
    let numeri = [];

    inputUtente.forEach(input => {
        let valore = parseInt(input.value);
        if (numeriGenerati.includes(valore)) {
            numeriIndovinati++;
            numeri.push([valore])
        }
    });

    paragrafo.innerText = `Hai indovinato ${numeriIndovinati} numeri su ${numeriGenerati.length}. I numeri indovinati sono (${numeri})`;
});


