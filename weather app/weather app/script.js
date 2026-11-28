function getWeather() {
    const apiKey = 'b0fcddf9fb9916dcafd3aa044465d91f';
    const city = document.getElementById('city').value;

    if (!city) {
        alert('Please enter a city');
        return;
    }

    const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}`;

    fetch(currentWeatherUrl)
        .then(response => response.json())
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            alert('Error fetching current weather data.');
        });

    fetch(forecastUrl)
        .then(response => response.json())
        .then(data => {
            displayHourlyForecast(data.list);
        })
        .catch(error => {
            alert('Error fetching hourly forecast data.');
        });
}

function displayWeather(data) {
    const tempDiv = document.getElementById('temp-div');
    const infoDiv = document.getElementById('weather-info');
    const iconDiv = document.getElementById('weather-icon');
    const forecastDiv = document.getElementById('hourly-forecast');

    tempDiv.innerHTML = '';
    infoDiv.innerHTML = '';
    forecastDiv.innerHTML = '';
    iconDiv.innerHTML = '';

    if (data.cod === 404) {
        alert('City not found.');
        infoDiv.innerHTML = `<p>${data.message}</p>`;
        return;
    }

    const cityName = data.name;
    const temp = Math.round(data.main.temp - 273.15);
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    tempDiv.innerHTML = `<p>${temp}°C</p>`;
    infoDiv.innerHTML = `<p>${cityName}</p><p>${description}</p>`;
    iconDiv.innerHTML = `<img src="${iconUrl}" alt="${description}" />`;
}

function displayHourlyForecast(hourlyData) {
    const hourlyForecastDiv = document.getElementById('hourly-forecast');
    const next24Hours = hourlyData.slice(0, 8);

    hourlyForecastDiv.innerHTML = '';

    next24Hours.forEach(item => {
        const dateTime = new Date(item.dt * 1000);
        const hour = dateTime.getHours();
        const temperature = Math.round(item.main.temp - 273.15);
        const iconCode = item.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}.png`;

        const hourlyItemHtml = `
            <div class="hourly-item">
                <span>${hour}:00</span>
                <img src="${iconUrl}" alt="Hourly Weather Icon">
                <span>${temperature}°C</span>
            </div>
        `;

        hourlyForecastDiv.innerHTML += hourlyItemHtml;
    });
}
