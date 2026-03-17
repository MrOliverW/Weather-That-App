const API_KEY = 'c936025c701bb187a9b6acfc4c07b503'; 
const BASE_URL = 'http://api.weatherstack.com/current';

// A curated list of cities to enable "Weather Hunting"
const GLOBAL_CITIES = [
    "Seattle", "Tokyo", "London", "Reykjavik", "Cairo", 
    "Mumbai", "Sydney", "New York", "Sao Paulo", "Bangkok",
    "Moscow", "Nairobi", "Vancouver", "Paris", "Dubai"
];

// --- DOM INITIALIZATION ---
// Initialize the app when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const randomBtn = document.getElementById('random-btn');
    const searchBtn = document.getElementById('search-btn');
    const inputField = document.getElementById('weather-input');
    const displayDiv = document.getElementById('weather-display');

    // 1. Initialize Task 1 (Random Teleport)
    randomBtn.addEventListener('click', async () => {
        displayDiv.innerHTML = "🌀 Teleporting to a random city...";
        try {
            const data = await getRandomWeather();
            renderWeather(data);
        } catch (err) {
            displayDiv.innerHTML = "❌ Error: " + err.message;
        }
    });

    // 2. Initialize Task 2 (Weather Hunter)
    searchBtn.addEventListener('click', async () => {
        const condition = inputField.value.trim();
        if (!condition) return alert("Please enter a condition (e.g., Sunny)!");

        displayDiv.innerHTML = `📡 Scanning the globe for "${condition}"...`;
        
        const result = await findWeatherByCondition(condition);
        if (typeof result === 'string') {
            displayDiv.innerHTML = `⚠️ ${result}`;
        } else {
            renderWeather(result.data, result.city);
        }
    });
});

/**
 * Renders the weather data into the HTML
 */
function renderWeather(data, cityName = null) {
    const displayDiv = document.getElementById('weather-display');
    const name = cityName || data.location.name;
    
    displayDiv.innerHTML = `
        <h3>${name}, ${data.location.country}</h3>
        <p><strong>${data.current.weather_descriptions[0]}</strong></p>
        <p>Temp: ${data.current.temperature}°C (Feels like ${data.current.feelslike}°C)</p>
        <img src="${data.current.weather_icons[0]}" alt="weather icon">
    `;
}

// --- CORE LOGIC WITH ORIGINAL COMMENTS ---

/**
 * Generates weather for a random location
 */
async function getRandomWeather() {
    const randomCity = GLOBAL_CITIES[Math.floor(Math.random() * GLOBAL_CITIES.length)];
    //global_cities.length generates a random number between 0 and 14
    //math.floor rounds the number down to the nearrest whole number
    return await fetchWeatherData(randomCity);
    //using the fetch method to get the weather data for the random city and returning it
}

/**
 * Finds a location based on a specific condition (e.g., "Sunny")
 */
/**
 * Finds a location based on a specific condition (e.g., "Sunny")
 */
async function findWeatherByCondition(targetCondition) {
    console.log(`Searching for ${targetCondition}...`);
    
    // Shuffle cities to ensure randomness each time
    const shuffled = [...GLOBAL_CITIES].sort(() => 0.5 - Math.random());

    for (const city of shuffled) {
        try {
            // Attempt to fetch weather for the current city in the loop
            const data = await fetchWeatherData(city);
            
            // Check if the data exists and has the expected weather description
            if (data && data.current && data.current.weather_descriptions) {
                const description = data.current.weather_descriptions[0].toLowerCase();
                
                // If it matches, return immediately to the 'manager'
                if (description.indexOf(targetCondition.toLowerCase()) !== -1) {
                    return { city, data };
                }
            }
        } catch (err) {
            // If one API call fails (like a timeout or rate limit), 
            // we log it to the console but 'continue' the loop to the next city.
            console.warn(`Skipping ${city} due to error:`, err.message);
            continue; 
        }
    }

    // If the loop finishes completely without a match, return this string
    return "No matches found in current city pool. Try another condition!";
}

/**
 * Helper: API Fetcher
 */
async function fetchWeatherData(query) {
    //this function is responsible for making the actual API call to the Weatherstack service. 
    // It constructs the URL using the base URL, API key, and query (which can be a city name).
    //  It then fetches the data, parses it as JSON, and checks for any errors in the response. 
    // If an error is found, it throws an exception with the error information; otherwise, it returns the weather data.
    const response = await fetch(`${BASE_URL}?access_key=${API_KEY}&query=${query}`);
    const data = await response.json();
    if (data.error) throw new Error(data.error.info);
    return data;
}