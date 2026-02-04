let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");
let weatherTypeImg = document.getElementById("weather-type-img");

let temperature = document.getElementById("temperature");
let windSpeed = document.getElementById("wind-speed");
let humidity = document.getElementById("humidity");
let cityLocation = document.getElementById("cityLocation");
let date = document.getElementById("date");
let weatherType = document.getElementById("weather-type");

async function fetchWeather(city) {
  let apiid = "48dd946ed891ba9b68f926d759ccad4b";
  let src = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiid}&units=metric`;

  let fetchPromise = new Promise((resolve, reject) => {
    let fetchData = fetch(src);
    fetchData
      .then((response) => {
        if (!response.ok) {
          throw new Error("Not Found!");
        }
        return response.json();
      })
      .then((val) => {
        resolve(val);
      })
      .catch((e) => {
        temperature.innerHTML = `0`;
        cityLocation.innerHTML = `City Not Found!`;
        windSpeed.innerHTML = `0 km/hr`;
        humidity.innerHTML = `0 %`;
        weatherType.innerHTML = `!!!`;
      });
  });

  
  let data = await fetchPromise;
  // console.log(data);
  temperature.innerHTML = `${data.main.temp}`;
  cityLocation.innerHTML = `${data.name}`;
  windSpeed.innerHTML = `${data.wind.speed}km/hr`;
  humidity.innerHTML = `${data.main.humidity}%`;
  weatherType.innerHTML = `${data.weather[0].main}`;
}

window.onload = dateFun();
function dateFun(){
  let dt = new Date();
  let dateVal = dt.getDate();
  let month = dt.toLocaleString("default", { month: "short" })
  let year = dt.getFullYear();
  date.innerHTML = `${month} ${dateVal} , ${year}`;
}

searchBtn.addEventListener("click", async () => {
  let city = cityInput.value;
  console.log("Fetching weather... " + city);
  await fetchWeather(city);
  console.log("Fetching done");
});
