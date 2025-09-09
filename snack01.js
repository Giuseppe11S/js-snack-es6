// Snack 1
// Creare un array di oggetti:
// Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
// Stampare a schermo la bici con peso minore.

const biciclette = [

  { nome: "Specialized Tarmac SL7", peso: 6.8 },
  { nome: "Trek Emonda SLR 9", peso: 6.7 },
  { nome: "Canyon Aeroad CFR", peso: 7.0 },
  { nome: "BMC Teammachine SLR01", peso: 6.9 },
  { nome: "Pinarello Dogma F", peso: 6.85 }

];


// inizio confrontando con la prima bicicletta
let pesoBiciLeggera = biciclette[0];

// ciclo per analizzare il preso di ogni oggetto
for(let i = 0; i < biciclette.length; i++){

  let weightBici = biciclette[i];
  //confrontare tutti i pesi di ogni bici con la prima bicicletta
  if(weightBici.peso < pesoBiciLeggera.peso){
    pesoBiciLeggera = weightBici;
  }
}

console.log('La bici più leggera è', pesoBiciLeggera);