AOS.init();

async function callApi(city) {
  const apiKey = "eff4ac1e89fd4e1cb4a70121251308";
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

  try {
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
    console.log(`Temperature in ${city}:`, data["current"]["temp_c"]);
    setDetails(data); // Assuming setDetails is defined elsewhere
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
}

callApi("colombo");

function setDetails(data){
     //console.log(data["current"]["temp_f"]);

    const fakeData = {
        current: {
            temp: data["current"]["temp_c"],
            condition: 'Partly Cloudy',
            humidity: 65,
            wind: 12
        },
        forecast: [
            { day: 'Monday', temp: 30, condition: 'Sunny' },
            { day: 'Tuesday', temp: 27, condition: 'Rainy' },
            { day: 'Wednesday', temp: 25, condition: 'Cloudy' },
            { day: 'Thursday', temp: 32, condition: 'Clear' },
            { day: 'Friday', temp: 29, condition: 'Stormy' }
        ]
    };

    // Populate Current Weather
    const currentTemp = document.getElementById('current-temp');
    const condition = document.getElementById('condition');
    const humidity = document.getElementById('humidity');
    const wind = document.getElementById('wind');

    if (currentTemp && condition && humidity && wind) {
        currentTemp.innerHTML = `${data.current.temp_c}°C`;
        condition.innerHTML = `Condition: ${data.current.condition.text}`;
        humidity.innerHTML = `Humidity: ${data.current.humidity}`;
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`;
    } else {
        console.error('Current weather elements not found');
    }

    const forecastContainer = document.getElementById('forecast');
    forecastContainer.innerHTML = '';
    let timeDelay = 200;
    fakeData.forecast.forEach(day => {
        const dayElem = document.createElement('div');
        dayElem.classList.add('day');
        dayElem.setAttribute('data-aos', 'fade-up');
        dayElem.setAttribute('data-aos-delay', timeDelay)
        dayElem.innerHTML = `
        <h3>${day.day}</h3>
        <div class="temp">${day.temp}°C</div>
        <div class="condition">${day.condition}</div>
    `;
        forecastContainer.appendChild(dayElem);
        timeDelay += 100;
    });

    // Generate Particles
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        console.log('Particles container found, generating particles');
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.width = `${Math.random() * 3 + 1}px`;
            particle.style.height = particle.style.width;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${Math.random() * 5 + 5}s`;
            particle.style.animationDelay = `${Math.random() * 5}s`;
            particlesContainer.appendChild(particle);
        }
    } else {
        console.error('Particles container not found');
    }
}

// document.addEventListener('DOMContentLoaded', () => {

//    // console.log(data["current"]["temp_f"]);

//     const fakeData = {
//         current: {
//             temp: 28,
//             condition: 'Partly Cloudy',
//             humidity: 65,
//             wind: 12
//         },
//         forecast: [
//             { day: 'Monday', temp: 30, condition: 'Sunny' },
//             { day: 'Tuesday', temp: 27, condition: 'Rainy' },
//             { day: 'Wednesday', temp: 25, condition: 'Cloudy' },
//             { day: 'Thursday', temp: 32, condition: 'Clear' },
//             { day: 'Friday', temp: 29, condition: 'Stormy' }
//         ]
//     };

//     // Populate Current Weather
//     const currentTemp = document.getElementById('current-temp');
//     const condition = document.getElementById('condition');
//     const humidity = document.getElementById('humidity');
//     const wind = document.getElementById('wind');

//     if (currentTemp && condition && humidity && wind) {
//         currentTemp.innerHTML = `${fakeData.current.temp}°C`;
//         condition.innerHTML = `Condition: ${fakeData.current.condition}`;
//         humidity.innerHTML = `Humidity: ${fakeData.current.humidity}%`;
//         wind.innerHTML = `Wind: ${fakeData.current.wind} km/h`;
//     } else {
//         console.error('Current weather elements not found');
//     }

//     const forecastContainer = document.getElementById('forecast');
//     let timeDelay = 200;
//     fakeData.forecast.forEach(day => {
//         const dayElem = document.createElement('div');
//         dayElem.classList.add('day');
//         dayElem.setAttribute('data-aos', 'fade-up');
//         dayElem.setAttribute('data-aos-delay', timeDelay)
//         dayElem.innerHTML = `
//         <h3>${day.day}</h3>
//         <div class="temp">${day.temp}°C</div>
//         <div class="condition">${day.condition}</div>
//     `;
//         forecastContainer.appendChild(dayElem);
//         timeDelay += 100;
//     });

//     // Generate Particles
//     const particlesContainer = document.getElementById('particles');
//     if (particlesContainer) {
//         console.log('Particles container found, generating particles');
//         for (let i = 0; i < 50; i++) {
//             const particle = document.createElement('div');
//             particle.classList.add('particle');
//             particle.style.width = `${Math.random() * 3 + 1}px`;
//             particle.style.height = particle.style.width;
//             particle.style.left = `${Math.random() * 100}%`;
//             particle.style.animationDuration = `${Math.random() * 5 + 5}s`;
//             particle.style.animationDelay = `${Math.random() * 5}s`;
//             particlesContainer.appendChild(particle);
//         }
//     } else {
//         console.error('Particles container not found');
//     }
// });

// Update city name from search input
function updateCity() {
    const cityInput = document.getElementById('city-search');
    const cityDisplay = document.getElementById('city');
    if (cityInput && cityDisplay) {
        const newCity = cityInput.value.trim() || 'Neo-Tokyo';
        console.log('Updating city to:', newCity);
        cityDisplay.textContent = newCity;
        cityInput.value = ''; // Clear input after search
        callApi(newCity);
    } else {
        console.error('City input or display element not found');
    }
}