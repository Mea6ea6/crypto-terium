// Demo converter: fixed rate of 6.27 TRR per 1 SOL, rounded to 2 decimals.
const RATE = 6.27;
const MAX_TRR = 100;

const trr = document.getElementById("Trr");
const sol = document.getElementById("Sol");
const maxButton = document.getElementById("max");

function trrToSol() {
  sol.value = parseFloat((parseFloat(trr.value) / RATE).toFixed(2));
}

function solToTrr() {
  trr.value = parseFloat((parseFloat(sol.value) * RATE).toFixed(2));
}

trr.addEventListener("input", trrToSol);
sol.addEventListener("input", solToTrr);

maxButton.addEventListener("click", () => {
  trr.value = MAX_TRR;
  trrToSol();
});
