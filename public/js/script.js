const apiKey = "2e6f36625a8f56083532a755321428e7"; 
let isCelsius = true;

// DOM elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const recentList = document.getElementById("recentList");
const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const feelsEl = document.getElementById("feelsLike");
const humidityEl = document.getElementById("humidity");
const conditionEl = document.getElementById("condition");
const lastUpdatedEl = document.getElementById("lastUpdated");
const unitLabel = document.getElementById("unitLabel");
const unitLabel2 = document.getElementById("unitLabel2");
const toggleBtn = document.getElementById("toggleBtn");

// Initialize Bootstrap Modal
const errorModal = new bootstrap.Modal(document.getElementById('errorModal'));

// Load recent searches
function loadRecent() {
  const recent = JSON.parse(localStorage.getItem("recentCities")) || [];
  recentList.innerHTML = "";

  recent.forEach(city => {
    const btn = document.createElement("button");
    // Updated classes for Bootstrap styling
    btn.className = "btn btn-outline-secondary btn-sm mb-1 text-start";
    btn.textContent = city;
    btn.onclick = () => fetchWeather(city);
    recentList.appendChild(btn);
  });
}

// Save recent city
function saveRecent(city) {
  let recent = JSON.parse(localStorage.getItem("recentCities")) || [];
  // Capitalize first letter for consistency
  city = city.charAt(0).toUpperCase() + city.slice(1);
  
  if (!recent.includes(city)) {
    recent.unshift(city);
    if (recent.length > 5) recent.pop();
  }
  localStorage.setItem("recentCities", JSON.stringify(recent));
  loadRecent();
}

// Fetch weather data
async function fetchWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const response = await axios.get(url);
    const data = response.data;

    cityEl.textContent = data.name;
    tempEl.textContent = Math.round(data.main.temp);
    feelsEl.textContent = Math.round(data.main.feels_like);
    humidityEl.textContent = data.main.humidity;
    conditionEl.textContent = data.weather[0].description;
    lastUpdatedEl.textContent = "Updated: " + new Date().toLocaleTimeString();

    // Reset units to Celsius on new search for consistency
    isCelsius = true;
    unitLabel.textContent = "C";
    unitLabel2.textContent = "C";

    saveRecent(city);

  } catch (error) {
    // INTERACTIVE FEATURE: Show Bootstrap Modal instead of alert
    errorModal.show();
  }
}

// Search button
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return;
  fetchWeather(city);
});

// Allow "Enter" key to search
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();
        if(city) fetchWeather(city);
    }
});

// Toggle °C / °F
toggleBtn.addEventListener("click", () => {
  // Prevent toggling if no data exists
  if(tempEl.textContent === "--") return;

  let t = parseFloat(tempEl.textContent);
  let f = parseFloat(feelsEl.textContent);

  if (isCelsius) {
    tempEl.textContent = Math.round((t * 9/5) + 32);
    feelsEl.textContent = Math.round((f * 9/5) + 32);
    unitLabel.textContent = "F";
    unitLabel2.textContent = "F";
  } else {
    tempEl.textContent = Math.round((t - 32) * 5/9);
    feelsEl.textContent = Math.round((f - 32) * 5/9);
    unitLabel.textContent = "C";
    unitLabel2.textContent = "C";
  }
  isCelsius = !isCelsius;
});

window.onload = () => {
  loadRecent();
  const recent = JSON.parse(localStorage.getItem("recentCities"));
  if (recent && recent.length > 0) {
    fetchWeather(recent[0]);
  }
};