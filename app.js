let counter = 0;
const display = document.querySelector("#counter");
const lower = document.querySelector("#decrement");
const add = document.querySelector("#increment");

function update() {
  display.textContent = counter;
  display.style.color = counter > 0 ? "green" : counter < 0 ? "red" : "#333333";
}

lower.addEventListener("click", function () {
  counter--;
  update();
});

add.addEventListener("click", function () {
  counter++;
  update();
});
