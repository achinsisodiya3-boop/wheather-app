

const apikey = "630ee56e4a931143b5b3bbb788ce3c7f";

const btn = document.querySelector("#search-form");
const cityinput = document.querySelector("#city-input");


function displayWeather(cityName, temperature, humidity, windSpeed, description, weatherIcon) {

    const cityNameElement = document.querySelector("#city-name");
    const temperatureElement = document.querySelector("#temperature");
    const humidityElement = document.querySelector("#percent");
    const windSpeedElement = document.querySelector("#wind-speed");
    const descriptionElement = document.querySelector("#wheather-condition");
    const weatherIconElement = document.querySelector("#weather-icon");
    const currentDateElement = document.querySelector("#current-date");
    const currentdayElement= document.querySelector("#current-day");

    
    cityNameElement.textContent = cityName;
    temperatureElement.textContent = `${temperature}°C`;
    humidityElement.textContent = `${humidity}%`;
    windSpeedElement.textContent = `${windSpeed} m/s`;
    descriptionElement.textContent = description;
    currentDateElement.textContent = new Date().toLocaleDateString(undefined, { weekday: 'long',day:'numeric',month: 'long' });


    
    const iconURL = `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`;

    weatherIconElement.src = iconURL;
    weatherIconElement.alt = description;
}



btn.addEventListener("submit", async (event) => {
    event.preventDefault(); 

    let city = cityinput.value.trim();

    
    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const BASE_URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;

    try {

        
        let response = await fetch(BASE_URL);
        console.log("Status:", response.status);
console.log("Response:", await response.clone().json());

        
        if (!response.ok) {
            throw new Error("City not found. Please enter a valid city name.");
        }

        
        let data = await response.json();

        
        const cityName = data.name;
        const temperature = data.main.temp;
        const humidity = data.main.humidity;
        const windSpeed = data.wind.speed;
        const description = data.weather[0].description;
        const weatherIcon = data.weather[0].icon;

        
        displayWeather(
            cityName,
            temperature,
            humidity,
            windSpeed,
            description,
            weatherIcon
        );
        

        






    } catch (error) {

        console.error("Error fetching weather data:", error);
        alert(error.message);

    }

    const hourlyForecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;
    const hourlyForecastContainer = document.querySelector("#hourly-container");

    try {
        const hourlyResponse = await fetch(hourlyForecastURL);
        if (!hourlyResponse.ok) {
            throw new Error("Error fetching hourly forecast data.");
        }

        const hourlyData = await hourlyResponse.json();
        displayHourlyForecast(hourlyData);

        function displayHourlyForecast(hourlyData) {
            hourlyForecastContainer.innerHTML = "";
            const forecast= hourlyData.list.slice(0, 5);
            forecast.forEach((forecastItem) => {
                const forecastTime = new Date(forecastItem.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const forecastTemp = forecastItem.main.temp;
                const forecastIcon = forecastItem.weather[0].icon;
                const forecastDescription = forecastItem.weather[0].description;

// Create the card
const card = document.createElement("div");
card.classList.add("hour-card");

// Create time element
const timeElement = document.createElement("p");
timeElement.textContent = forecastTime;

// Create weather icon
const iconElement = document.createElement("img");
iconElement.src = `https://openweathermap.org/img/wn/${forecastIcon}.png`;
iconElement.alt = forecastDescription;

// Create temperature element
const tempElement = document.createElement("p");
tempElement.textContent = `${forecastTemp}°C`;

// Add elements to card
card.append(timeElement, iconElement, tempElement);

// Add card to container
hourlyForecastContainer.appendChild(card);

            })
        };
            






    } catch (error) {
        console.error("Error fetching hourly forecast data:", error);
        alert(error.message);
    }
    const dailyForecastURL2 = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;
    const dailyforecastContainer= document.querySelector("#daily-container");

    try{
        const dailyResponse = await fetch(dailyForecastURL2);
        if(!dailyResponse.ok){
            throw new Error("Error fetching daily forecast data.");
        }

        const dailyData= await dailyResponse.json();
        displayDailyforecast(dailyData);

        function displayDailyforecast(dailyData){
            dailyforecastContainer.innerHTML="";
            const dailyForecast= dailyData.list.filter(item => item.dt_txt.includes("12:00:00"));
            dailyForecast.forEach((forecastItem)=>{
                const forecastDate= new Date(forecastItem.dt * 1000).toLocaleDateString(undefined, { weekday: 'long',day:'numeric',month: 'long' });
                const forecastTemp= forecastItem.main.temp;
                const forecastIcon= forecastItem.weather[0].icon;
                const forecastDescription= forecastItem.weather[0].description;

                const card= document.createElement("div");
                card.classList.add("day-card");

                const timeElement= document.createElement("p");
                timeElement.textContent= forecastDate;
                const tempElement= document.createElement("p");
                tempElement.textContent= `${forecastTemp}°C`;
                const iconElement= document.createElement("img");
                iconElement.src= `https://openweathermap.org/img/wn/${forecastIcon}.png`;
                iconElement.alt= forecastDescription;

                card.append(timeElement, tempElement, iconElement);
                dailyforecastContainer.appendChild(card);



            });
        }








    }catch (error) {
        console.error("Error fetching hourly forecast data:", error);
        alert(error.message);
    }



});

window.addEventListener("DOMContentLoaded", () => {
    cityinput.value = "Bhopal";
    btn.requestSubmit();
});



    


