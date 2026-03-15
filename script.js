const apiKey = "31943938bff26ea6e70f8ed1496100d0";

async function getWeather(){

const city = document.getElementById("cityInput").value;

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

const res = await fetch(url);
const data = await res.json();

document.getElementById("temp").innerHTML = data.main.temp + "°C";
document.getElementById("desc").innerHTML = data.weather[0].description;

document.getElementById("humidity").innerHTML =
data.main.humidity + "%";

document.getElementById("wind").innerHTML =
data.wind.speed + " km/h";

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

}

/* auto detect location */

navigator.geolocation.getCurrentPosition(async position=>{

const lat = position.coords.latitude;
const lon = position.coords.longitude;

const url =
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

const res = await fetch(url);
const data = await res.json();

document.getElementById("temp").innerHTML = data.main.temp + "°C";
document.getElementById("desc").innerHTML = data.weather[0].description;

document.getElementById("humidity").innerHTML =
data.main.humidity + "%";

document.getElementById("wind").innerHTML =
data.wind.speed + " km/h";

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

});