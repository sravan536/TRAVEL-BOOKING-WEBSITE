async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "YOUR_API_KEY";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather data not found");
        }

        const data = await response.json();

        document.getElementById("city-name").innerText =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").innerText =
            `🌡 Temperature: ${data.main.temp} °C`;

        document.getElementById("description").innerText =
            `☁ Weather: ${data.weather[0].description}`;

        document.getElementById("humidity").innerText =
            `💧 Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").innerText =
            `🌬 Wind Speed: ${data.wind.speed} m/s`;
        document.getElementById("city").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}