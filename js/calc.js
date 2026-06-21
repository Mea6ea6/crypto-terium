let trr = document.getElementById("Trr");
function TrrToSol() {
  let output = parseFloat(trr.value) / 6.27;
  sol.value = parseFloat(output.toFixed(2));
}

function clickFN() {
  trr.value = 0;
  trr.value = parseInt(trr.value, 10) + 100;
}
function changeHandler(val) {
  if (Number(trr.value) > 100) {
    trr.value = 100;
  }
}
document.getElementById("max").addEventListener("click", clickFN);
document.getElementById("max").addEventListener("click", TrrToSol);

let sol = document.getElementById("Sol");
function SolToTrr() {
  let output = parseFloat(sol.value) * 6.27;
  trr.value = parseFloat(output.toFixed(2));
}