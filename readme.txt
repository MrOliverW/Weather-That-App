Need access node.js environment. (wanna keep those API keys hidden)
Need access to Weatherstack API Access Key (free)
https://youtu.be/2mnIP4Gqrd0


A small JS web app that integrate with the WeatherStack app.

Unlike traditional apps that tell you the weather where you are, this app focuses on where you could be.

It's function is to provide information about the weather. The app generates information about a random place and what the 
weather is there. The app also picks a random place and provides information about the weather based on the type of weather 
the user selects (e.g. user picks rainly, app picks somwhhere where it's raining and provides information).

It pulls from a GLOBAL_CITIES array. Using Math.random(), it selects a city and queries the /current endpoint of the Weatherstack API to display live data.

: Since the API is designed for location-to-weather queries, the app performs a linear search. 
It iterates through a shuffled list of cities, calls the API for each, and checks the weather_descriptions string. 
If a match is found (e.g., the user wants "Rain" and London is currently "Light Rain"), it stops and returns that city.

Using a discovery mechanism to find random locations and a filter mechanism to do weather-based searches.

Weatherstack doesn't have a search by weather condition endpoint so using a reverse search strategy to allocate for this.

Teleport: Generates weather for a random coordinate or city
Weather Hunter: Takes a keyword (e.g.: "Rain") and scans a list of cities for a match.

