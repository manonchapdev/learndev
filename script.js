//Exercice1// 
const prenom = "manon";
const age = 25;
const ville = "Paris";

console.log(`Bonjour, je m'appelle ${prenom}, j'ai ${age} ans et j'habite à ${ville}.`);

//Exercice2 calculatrice TVA//
let prixHT = 100;
let tauxTVA = 0.2; 
const prixTTC = prixHT * (1 + tauxTVA);

console.log(`Le prix TTC est de ${prixTTC} euros.`);

prixHT = 49.99;
tauxTVA = 0.1;

console.log(`Le prix TTC est de ${prixHT * (1 + tauxTVA)} euros.`);

//Exercice3//
// pour les nombres d 1 à 20 si divisible par 3 afficher "Fizz",
//  si divisible par 5 afficher "Buzz", 
// si divisible par 3 et 5 afficher "FizzBuzz" sinon afficher le nombre
const i = 15;

for (let i = 1 ; i <= 20; i++){

    if (i % 3 === 0 && i % 5 === 0 ) {
        console.log("FizzBuzz"); 
    } 
    else if ( 1 % 3 === 0 ) {
        console.log("Fizz"); 
    } else if ( i % 5 === 0 ) {
        console.log("Buzz");
    }
}

//Exercice4//
const note = 10;
if (note <10) {
    console.log("Ajourné");
} else if (note >=10 && note <12) {
    console.log('Passable')
} else if (note >= 12 && note <14) {
    console.log('Assez bien')
} else if ( note >= 14 && note <16) {
    console.log('Bien')
} else if ( note >= 16 && note <=20) {
    console.log('Très bien')
}

//Exo libre// 
// ecrire un programme qui détermine si une année est bissextile ou non. 
// Une année est bissextile si elle est divisible par 4, 
// mais pas par 100, 
// sauf si elle est divisible par 400.

const a = 2026;
if ( a % 4 === 0 && a % 100 !== 0 || a % 400 === 0 ) {
    console.log('L\'année est bissextile.');
} else {
    console.log('L\'année n\'est pas bissextile.');
}

// Créer un convertisseur de température".
// l'utilisateur a une température en Celsieur qu'on veut afficher en Farhenheit et Kelvin.
 
let C = 33 ; 

// Formules //
let F = C * 9/5 + 32 ;
let K = C + 273.15 ;

console.log (`La température en Celsius est de ${C}°C, ${F}°F en Farenheit et ${K}°K en Kelvin.`);
