console.log("Hello, Weather App!");


const form = document.getElementById("weatherForm");
const input = document.getElementById("cityInput");
  const display = document.getElementById("weatherResult");
const gifElement = document.getElementById("weatherGif");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const city = input.value.trim();
    if (city) {
        getweather(city);
    }
});



async function getweather(city){
    const apikey="ZBQALAHEWADW833WUZHGJKE5T"
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${apikey}&unitGroup=metric&contentType=json`;
        display.innerHTML = `<p>Loading...</p>`;
        try{
    const response= await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data =await response.json();
    console.log(data);
   
    const temperature = data.currentConditions.temp;
    const adress=data.resolvedAddress;
    const conditions=data.currentConditions.conditions;

  
    display.innerHTML = `<h2>Weather in ${adress}</h2>
    <p>Temperature: ${temperature}°C</p>
    <p>Conditions: ${conditions}</p>`;
    const conditionlower = conditions.toLowerCase();
    if (conditionlower.includes("rain")) {
        display.innerHTML += `<p>Don't forget your umbrella! ☔</p>`;
        document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbmJvd2VyfGVufDB8fDB8fA%3D%3D&w=1000&q=80')";
     }
    else if (conditionlower.includes("cloud")) {
        display.innerHTML += `<p>It's a bit cloudy today. ☁️</p>`;
        document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdWR5JTIwd2VhdGhlcnxlbnwwfHwwfHw%3D&w=1000&q=80')";
    }
    else if (conditionlower.includes("sun")) {
        display.innerHTML += `<p>It's sunny outside! ☀️</p>`;
        document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3Vubnl8ZW58MHx8MHx8&w=1000&q=80')";
    }
    else {
        display.innerHTML += `<p>Have a great day! 🌤️</p>`;
        document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2VhdGhlcnxlbnwwfHwwfHw%3D&w=1000&q=80')";
    }

const forecastdays= data.days.slice(0,7);
let forecasthmtl="<h3>7-Day Forecast</h3>";
forecastdays.forEach(day=>{
    const date=day.datetime;
    const temp=day.temp;
    const conditions=day.conditions;
    forecasthmtl+=`<p>${date}: ${temp}°C, ${conditions}</p>`;
});
display.innerHTML+=forecasthmtl;
    
    let gifUrl = "";

try {
  gifUrl = await getGif(conditions);

  if (gifUrl) {
    gifElement.src = gifUrl;
    gifElement.style.display = "block";
  }
} catch (error) {
  console.log("GIF failed:", error);
  gifElement.style.display = "none";
}
}
 catch(error){
        display.innerHTML = `<p>Error fetching weather data. Please try again later.</p>`;
    }

}
async function getGif(condition) {
  const apiKey = "FEZqvGCfJ78pnwmg1ehjDkCFFEH0cqAH";

  const url = `https://api.giphy.com/v1/gifs/translate?api_key=${apiKey}&s=${condition}`;

  const response = await fetch(url);
  const data = await response.json();

  return data.data.images.original.url;
}



