console.log("שלום מהדפדפן");
document.title = "האתר שלי, עכשיו עם ג'אווהסקריפט";
console.log("הכותרת שונתה");
const button = document.querySelector("#hello-btn");
const counter = document.querySelector("#counter");
let clicks = 0;

function showClicks(count) {
  if (count === 0) {
    counter.textContent = "עדיין לא לחצו";
  } else {
    counter.textContent = "לחצו " + count + " פעמים";
  }
  if (count > 5) {
    counter.style.color = "crimson";
  } else {
    counter.style.color = "";
  }
}

button.addEventListener("click", function () {
  clicks = clicks + 1;
  showClicks(clicks);
});

const resetButton = document.querySelector("#reset-btn");

resetButton.addEventListener("click", function () {
  clicks = 0;
  showClicks(clicks);
});

