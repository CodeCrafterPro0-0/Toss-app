const tossBtn = document.getElementById("tossBtn");
const result = document.getElementById("result");
// Count
const totalEl = document.getElementById("total");
const headsEl = document.getElementById("heads");
const tailsEl = document.getElementById("tails");

let total = 0;
let heads = 0;
let tails = 0;

tossBtn.addEventListener("click", () => {
    total++;

    const random = parseInt(Math.random()*100);
    if (random > 49){
        heads++;
        result.innerText = "Heads";
    } else {
        tails++;
        result.innerText = "Tails"
    }
    totalEl.innerText = total;
    headsEl.innerText = heads;
    tailsEl.innerText = tails;

    console.log(random);
})
