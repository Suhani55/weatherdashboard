const apiKey = "4aeafbb76aea3e5f7504f22a89d2a0e8"; // Replace with your OpenWeatherMap API key

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherDiv = document.getElementById("weatherInfo");

  if (!city) {
    weatherDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    const { name, main, weather, wind } = data;

    weatherDiv.innerHTML = `
      <h2>📍 ${name}</h2>
      <p><strong>Temperature:</strong> ${main.temp} °C</p>
      <p><strong>Feels like:</strong> ${main.feels_like} °C</p>
      <p><strong>Humidity:</strong> ${main.humidity}%</p>
      <p><strong>Wind:</strong> ${wind.speed} m/s</p>
      <p><strong>Condition:</strong> ${weather[0].description}</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}
