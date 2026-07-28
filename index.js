const minute = document.querySelector(".minutes");
const second = document.querySelector(".seconds");
const input = document.querySelector("#inp");
const form = document.querySelector("#form");
const knopka = document.querySelector("#button");
let intervalId = 0;
let value = 0;

let every_sec = 0;
let every_minute = 0;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let value = input.value;
  intervalId = setInterval(() => {
    second.textContent = value;
    if (value == 0) {
      console.log("Відлік завершено");
      knopka.disabled = false;
      clearInterval(intervalId);
    }

    if (intervalId) {
      knopka.disabled = true;
    }
    value -= 1;
  }, 1000);
});

// let every_sec = 0;
// let every_minute = 0;
// setInterval(() => {
//   second.textContent = every_sec;
//   minute.textContent = every_minute;
//   every_sec += 1;
//   if (every_sec == 60) {
//     every_sec = 0;
//     every_minute += 1;
//   }
// }, 1000);
