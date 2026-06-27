// ============================
// OpenWeatherMap API Key
// ============================

const apiKey = "6ac0110d8be0b2b569adf804ffe7c1f9";

// ============================
// HTML Elements
// ============================

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const weather = document.getElementById("weather");

const loading = document.getElementById("loading");

const error = document.getElementById("error");

const cityName = document.getElementById("cityName");

const temp = document.getElementById("temp");

const condition = document.getElementById("condition");

const humidity = document.getElementById("humidity");

const wind = document.getElementById("wind");

const feels = document.getElementById("feels");

const sunrise = document.getElementById("sunrise");

const sunset = document.getElementById("sunset");

const icon = document.getElementById("icon");

// ============================
// Search Button
// ============================

searchBtn.addEventListener("click", getWeather);

// Press Enter

cityInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        getWeather();

    }

});

// ============================
// Fetch Weather
// ============================

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {

        error.innerHTML = "Please enter a city.";

        weather.style.display = "none";

        return;

    }

    loading.style.display = "block";

    error.innerHTML = "";

    weather.style.display = "none";

    try {

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

        );

        const data = await response.json();

        loading.style.display = "none";

        if (data.cod != 200) {

            error.innerHTML = "City not found.";

            return;

        }

        displayWeather(data);

    }

    catch {

        loading.style.display = "none";

        error.innerHTML = "Unable to fetch weather.";

    }

}

// ============================
// Display Weather
// ============================

function displayWeather(data) {

    cityName.innerHTML = `${data.name}, ${data.sys.country}`;

    temp.innerHTML = `${Math.round(data.main.temp)}°C`;

    condition.innerHTML = data.weather[0].description;

    humidity.innerHTML =
        `<strong>Humidity</strong><br>${data.main.humidity}%`;

    wind.innerHTML =
        `<strong>Wind</strong><br>${data.wind.speed} km/h`;

    feels.innerHTML =
        `<strong>Feels Like</strong><br>${Math.round(data.main.feels_like)}°C`;

    sunrise.innerHTML =
        `<strong>Sunrise</strong><br>${convertTime(data.sys.sunrise)}`;

    sunset.innerHTML =
        `<strong>Sunset</strong><br>${convertTime(data.sys.sunset)}`;

    icon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    weather.style.display = "block";

    changeBackground(

        data.weather[0].main,

        data.weather[0].icon

    );

}

// ============================
// Convert Time
// ============================

function convertTime(time) {

    const date = new Date(time * 1000);

    return date.toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

}

// ============================
// Change Background
// ============================

function changeBackground(weatherType, iconCode) {

    weatherType = weatherType.toLowerCase();

    let image = "images/default.jpg";

    if (weatherType.includes("clear")) {

        if (iconCode.includes("n")) {

            image = "images/night.jpg";

        }

        else {

            image = "images/clear.jpg";

        }

    }

    else if (weatherType.includes("cloud")) {

        image = "images/cloudy.jpg";

    }

    else if (weatherType.includes("rain")) {

        image = "images/rain.jpg";

    }

    else if (weatherType.includes("drizzle")) {

        image = "images/rain.jpg";

    }

    else if (weatherType.includes("snow")) {

        image = "images/snow.jpg";

    }

    else if (

        weatherType.includes("mist") ||

        weatherType.includes("fog") ||

        weatherType.includes("haze")

    ) {

        image = "images/mist.jpg";

    }

    else if (weatherType.includes("thunderstorm")) {

        image = "images/storm.jpg";

    }

    document.body.style.backgroundImage = `url('${image}')`;

}

// ============================
// Default City
// ============================

window.onload = () => {

    weather.style.display = "none";

    loading.style.display = "none";

    error.innerHTML = "";

    cityInput.value = "";

};