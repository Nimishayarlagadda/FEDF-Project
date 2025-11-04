const API_KEY = "819ecdcf5a5e882284f4b4867e9eb45e";

const loadingElement = document.getElementById("loading");
const weatherContentElement = document.getElementById("weather-content");
const errorContainerElement = document.getElementById("error-container");
const errorMessageElement = document.getElementById("error-message");

const locationElement = document.getElementById("location");
const temperatureElement = document.getElementById("temperature");
const weatherDescElement = document.getElementById("weather-desc");
const feelsLikeElement = document.getElementById("feels-like");
const humidityElement = document.getElementById("humidity");
const windSpeedElement = document.getElementById("wind-speed");

// Load weather for current location
document.addEventListener("DOMContentLoaded", getWeatherData);

function getWeatherData() {
  loadingElement.style.display = "block";
  weatherContentElement.style.display = "none";
  errorContainerElement.style.display = "none";

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => showError("⚠️ Unable to retrieve your location. Please enable location access.")
    );
  } else {
    showError("⚠️ Geolocation is not supported by your browser.");
  }
}

// Fetch weather by coordinates
function fetchWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  fetchWeather(url);
}

// Fetch weather by city name
function searchCityWeather() {
  const city = document.getElementById("city-input").value.trim();
  if (!city) {
    showError("⚠️ Please enter a city name.");
    return;
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},in&appid=${API_KEY}&units=metric`;
  fetchWeather(url);
}

// Common fetch function
function fetchWeather(url) {
  loadingElement.style.display = "block";
  weatherContentElement.style.display = "none";
  errorContainerElement.style.display = "none";

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("Weather data not found.");
      return response.json();
    })
    .then(data => displayWeatherData(data))
    .catch(() => showError("⚠️ Failed to fetch weather data. Please try again."));
}

// Display weather data
function displayWeatherData(data) {
  locationElement.textContent = `${data.name}, ${data.sys.country}`;
  temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
  weatherDescElement.textContent = data.weather[0].description;
  feelsLikeElement.textContent = `${Math.round(data.main.feels_like)}°C`;
  humidityElement.textContent = `${data.main.humidity}%`;
  windSpeedElement.textContent = `${data.wind.speed} m/s`;

  loadingElement.style.display = "none";
  weatherContentElement.style.display = "block";
}

// Show error
function showError(message) {
  errorMessageElement.textContent = message;
  loadingElement.style.display = "none";
  weatherContentElement.style.display = "none";
  errorContainerElement.style.display = "block";
}
