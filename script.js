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
