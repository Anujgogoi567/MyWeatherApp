
const API_KEY = "83e747fad5e458dac0c098d7d6965f40";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const message = document.getElementById("message");
    const weather = document.getElementById("weatherDetails");

    if (city === "") {
        message.innerText = "Please enter a city name!";
        weather.style.display = "none";
        return;
    }

    message.innerText = "Loading weather...";
    weather.style.display = "none";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "City not found!");
        }

        document.getElementById("cityName").innerText =
            data.name + ", " + data.sys.country;

        document.getElementById("temperature").innerText =
            data.main.temp + " °C";

        document.getElementById("condition").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            "Humidity: " + data.main.humidity + "%";

        document.getElementById("wind").innerText =
            "Wind Speed: " + data.wind.speed + " m/s";

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weather.style.display = "block";
        message.innerText = "";

    }

    catch (error) {

        message.innerText = error.message;
        weather.style.display = "none";

    }
}
