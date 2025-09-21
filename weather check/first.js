const stateSelect = document.getElementById("state");
const tempElement = document.getElementById("cel");

const apiKey = "fe7b37ba65710139cf1b49d908bc2869";

// When the select changes, call getWeather with new state
stateSelect.addEventListener("change", function () {
  const state = stateSelect.value;
  getWeather(state);
});

function getWeather(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(apiUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok.");
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      tempElement.innerHTML = `${Math.round(data.main.temp)}&deg;C`;

      document.querySelector(".detail p").innerText =
        data.weather[0].description;
      document.querySelector(".info").innerHTML = `
        <p>Wind: ${data.wind.speed} km/h</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Pressure: ${data.main.pressure} mb</p>
      `;
    })
    .catch((error) => {
      console.error("Error fetching weather:", error);
      alert("Weather data not available for this location.");
    });
}

// Get weather on initial load
getWeather(stateSelect.value);
