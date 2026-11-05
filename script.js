console.log("שלום מהדפדפן");
document.title = "האתר שלי, עכשיו עם ג'אווהסקריפט";
console.log("הכותרת שונתה");
const button = document.querySelector("#hello-btn");
const counter = document.querySelector("#counter");
let clicks = 0;

button.addEventListener("click", function () {
  clicks = clicks + 1;
  counter.textContent = "לחצו " + clicks + " פעמים";
});