let a;
let loesung;

function start() {
  a = Math.floor(Math.random() * (25 - 4 + 1)) + 4;
  loesung = a ** 2;

  document.getElementById("aufgabe").textContent = "Quadrat von " + a;
  document.getElementById("meldung").textContent = "";
  document.getElementById("eingabe").value = "";
  document.getElementById("nochmalBtn").style.display = "none";
}

function pruefen() {
  let eingabe = document.getElementById("eingabe").value;

  if (eingabe === "" || isNaN(eingabe)) {
    document.getElementById("meldung").textContent = "Bitte eine Zahl eingeben!";
    return;
  }

  if (Number(eingabe) === loesung) {
    document.getElementById("meldung").textContent = "Richtig!";
    document.getElementById("nochmalBtn").style.display = "inline";
  } else {
    document.getElementById("meldung").textContent = "Falsch, neuer Versuch!";
  }
}

function neu() {
  start();
}

/* Buttons verbinden */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("checkBtn").addEventListener("click", pruefen);
  document.getElementById("nochmalBtn").addEventListener("click", neu);
  start();
});
