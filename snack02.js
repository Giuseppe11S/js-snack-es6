// Snack2
// Creare un array di oggetti di squadre di calcio.
// Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
// Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
// Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
// Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.

const squadre = [

  {
      nome: "Juventus",
      puntiFatti: 25,
      falliSubiti: 15
  },
  {
      nome: "Inter",
      puntiFatti: 30,
      falliSubiti: 12
  },
  {
      nome: "Milan",
      puntiFatti: 28,
      falliSubiti: 18
  },
  {
      nome: "Napoli",
      puntiFatti: 32,
      falliSubiti: 20
  }

];

let miniSquad = [];

for(let i = 0; i < squadre.length; i++){

  // salvare tutti gli oggetti dentro una varb nuova
  let propSquad = squadre[i];

  // Generare un numero casuale fatto per le propr dell'oggetto
  propSquad.puntiFatti = Math.floor(Math.random() * 50) + 1
  propSquad.falliSubiti = Math.floor(Math.random() * 50) + 1

  miniSquad.push(propSquad.puntiFatti, propSquad.nome);


}

console.log(miniSquad);


