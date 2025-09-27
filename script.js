// Prosta wersja: START + 1..36 + META, ruchy wg kostki
const labels = ["START", ...Array.from({length:36}, (_,i)=>String(i+1)), "META"];
let position = 0; // start index w tablicy
const $ = (id) => document.getElementById(id);

function createBoard(){
  const board = $("board");
  board.innerHTML = "";
  labels.forEach((lbl, idx) => {
    const d = document.createElement("div");
    d.className = "cell";
    if (idx === 0) d.classList.add("start");
    if (idx === labels.length-1) d.classList.add("finish");
    d.textContent = lbl;
    board.appendChild(d);
  });
  highlight();
}

function rollDice(){
  const dice = Math.floor(Math.random()*6)+1;
  $("statusText").textContent = `🎲 Wyrzuciłeś/aś ${dice}.`;
  position += dice;
  if (position >= labels.length-1){
    position = labels.length-1;
    highlight();
    $("statusText").textContent = "🎉 META! Wygrałeś/aś!";
    $("rollBtn").disabled = true;
    return;
  }
  highlight();
}

function highlight(){
  const cells = document.querySelectorAll(".cell");
  cells.forEach(c => c.classList.remove("active"));
  cells[position].classList.add("active");
}

window.addEventListener("DOMContentLoaded", ()=>{
  createBoard();
  $("rollBtn").addEventListener("click", rollDice);
  $("statusText").textContent = "Na polu START. Rzuć kostką.";
});
