document.addEventListener('DOMContentLoaded', () => {
    const checkBtn = document.querySelector('.weather-search');
    const weatherInput = document.querySelector('#input');
    const cityName = document.querySelector('.city-name');
    const temp = document.querySelector('.temp');
    const desc = document.querySelector('.desc');
    const weatherIcon = document.querySelector('.weather-icon i');
    const feelsLike = document.querySelector('#feels-like');
    const humidity = document.querySelector('#humidity');
    const windSpeed = document.querySelector('#wind-speed');
    const pressure = document.querySelector('#pressure');
    const weatherInfo = document.querySelector('.weather-info');
    const showErrorDiv = document.querySelector('.showerror');
    const showErrorP = document.querySelector('.error');

    const api_key = '7acee805a4190d8a1ca7981764cb3d82';

    // Add event listener for button click
    checkBtn.addEventListener('click', () => {
        const city = weatherInput.value.trim();
        if (city === "") {
            showError("Please enter a city name");
            return;
        }
        getWeather(city).catch(error => showError(error.message));
    });

    // Add event listener for Enter key
    weatherInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = weatherInput.value.trim();
            if (city === "") {
                showError("Please enter a city name");
                return;
            }
            getWeather(city).catch(error => showError(error.message));
        }
    });

    async function getWeather(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data = await response.json();
        displayWeather(data);
    }

    function displayWeather(data) {
        // Update main weather info
        cityName.textContent = data.name;
        temp.textContent = `${Math.round(data.main.temp)}°C`;
        desc.textContent = data.weather[0].description;

        // Update weather icon based on condition
        updateWeatherIcon(data.weather[0].main);

        // Update additional details
        feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${data.wind.speed} m/s`;
        pressure.textContent = `${data.main.pressure} hPa`;

        // Show weather info and hide error
        weatherInfo.classList.add('active');
        showErrorDiv.classList.remove('active');
    }

    function updateWeatherIcon(weatherCondition) {
        switch (weatherCondition.toLowerCase()) {
            case 'clear':
                weatherIcon.className = 'fas fa-sun';
                break;
            case 'clouds':
                weatherIcon.className = 'fas fa-cloud';
                break;
            case 'rain':
                weatherIcon.className = 'fas fa-cloud-rain';
                break;
            case 'drizzle':
                weatherIcon.className = 'fas fa-cloud-drizzle';
                break;
            case 'thunderstorm':
                weatherIcon.className = 'fas fa-bolt';
                break;
            case 'snow':
                weatherIcon.className = 'fas fa-snowflake';
                break;
            case 'mist':
            case 'smoke':
            case 'haze':
            case 'fog':
                weatherIcon.className = 'fas fa-smog';
                break;
            default:
                weatherIcon.className = 'fas fa-cloud';
        }
    }

    function showError(message) {
        showErrorP.textContent = message;
        showErrorDiv.classList.add('active');
        weatherInfo.classList.remove('active');
    }
});