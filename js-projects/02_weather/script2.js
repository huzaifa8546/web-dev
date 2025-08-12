document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  const API_KEY = "1c6805f98da859ae02c0901bea9c797d";

  let weathers = JSON.parse(localStorage.getItem("weatherData"));
  if (weathers) {
    displayWeatherData(weathers);
  }

  getWeatherBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return;

    try {
      const weatherData = await fetchWeatherData(city);

      displayWeatherData(weatherData);
      saveWeather(weatherData);
    } catch (error) {
      showError();
    }
  });

  async function fetchWeatherData(city) {
    //fetch

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("city not found");
    }

    const data = await response.json();
    return data;
  }

  function displayWeatherData(data) {
    //display
    // console.log(data);
    const { name, main, weather } = data;
    const h2 = document.createElement("h2");
    const p = document.createElement("p");

    h2.innerHTML = `
    <span>${name}</span>
    `;
    p.innerHTML = `
    <span>Temperature:-${main.temp}</span>
    <br>
    <span>Weather:-${weather[0].description}</span>

    `;

  
    weatherInfo.innerHTML = ""; // Clear old data
    weatherInfo.appendChild(h2);
    weatherInfo.appendChild(p);
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  function showError() {
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  function saveWeather(data) {
    localStorage.setItem("weatherData", JSON.stringify(data));
  }
});
