let apiKey = "9exqA807YTJhlprkrSK0oQOmdoelWgAzN17MOT8O";

let dateInput = document.getElementById("dateInput");
let searchBtn = document.getElementById("searchBtn");
let titleEl = document.getElementById("title");
let imageEl = document.getElementById("image");
let resultCard = document.getElementById("result");
let calendarList = document.getElementById("calendarList");

let savedItems = [];

function getData(date) {
  let url = "https://api.nasa.gov/planetary/apod?api_key=" + apiKey + "&date=" + date;

  return fetch(url)
    .then(function (res) {
      if (!res.ok) {
        throw new Error("No se pudo obtener la información");
      }
      return res.json();
    })
    .then(function (data) {
      titleEl.textContent = data.date + " — " + data.title;
      imageEl.src = data.url;
      imageEl.alt = data.title;
      resultCard.classList.remove("hidden");
      addToCalendar(data);
    })
    .catch(function (error) {
      alert("Error: " + error.message);
    });
}

function addToCalendar(item) {
  savedItems.push(item);
  let li = document.createElement("li");
  li.textContent = item.date + ": " + item.title;
  calendarList.appendChild(li);
}

searchBtn.addEventListener("click", function () {
  let date = dateInput.value;
  if (!date) {
    alert("Elegí una fecha primero");
    return;
  }
  getData(date);
});
