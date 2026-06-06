

const API_KEY = "bb4513049fe411f64f24fe76c1527742";

async function getWeather(){

    const city =
    document.getElementById("city").value;

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try{

        const response =
        await fetch(url);

        const data =
        await response.json();

        displayWeather(data);

    }
    catch(error){

        alert("Error fetching data");

    }
}

function displayWeather(data){

    const weatherDiv =
    document.getElementById("weather");

    weatherDiv.innerHTML = `
        <div class="weather-card">

            <h2>${data.name}</h2>

            <h3>${data.main.temp} °C</h3>

            <p>${data.weather[0].description}</p>

            <p>Humidity:
            ${data.main.humidity}%</p>

            <p>Wind:
            ${data.wind.speed} km/h</p>

        </div>
    `;
}
localStorage.setItem(
 "favoriteCity",
 city
);
const city =
localStorage.getItem(
"favoriteCity"
);

navigator.geolocation.getCurrentPosition(
(position)=>{

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

console.log(lat,lon);

});
document.body.classList.toggle(
"dark"
);
https://api.openweathermap.org/data/2.5/forecast?q=Delhi&appid=bb4513049fe411f64f24fe76c1527742&units=metric
data.list
const icon =
data.weather[0].icon;

https://openweathermap.org/img/wn/${icon}@2x.png
async function getWeather() {

    const city = document.getElementById("city").value;

    try {

        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        console.log(data); // Important

        if(data.cod != 200){
            alert(data.message);
            return;
        }

        displayWeather(data);

    } catch(error) {
        console.log(error);
        alert("Something went wrong");
    }
}