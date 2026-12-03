//Haal met element "leeftijd " op uit het HTML document en sla dit op in de variable  outputText
 let outputText = document.getElementById("leeftijd");
//Vraag aan de gebruiker  debugger.m.v functie prompt in welke jaar ben je geboren  en sla dit op in de  variable geboortejaar
let geboortejaar = prompt("In welk jaar ben je geboren");
//Maak de rekensom van het huidige jaar - geboortejaar van de gebruiker en sla dit op in de variable leeftijd
let leeftijd = 2026 - Number(geboortejaar);
//Pak het element outputText en voog text + leeftijd toe aan deze  variable
outputText.innerHTML = "je bent ongeveer" + leeftijd + " jaar oud.";
 
console.log("outputText");