const inputBox=document.querySelector(".input-box");
const searchbtn=document.querySelector("#search-btn");
const weatherImg=document.querySelector(".weather-img");
const temperature=document.querySelector(".temperature");
const description=document.querySelector(".description");
const humidity=document.querySelector("#humidity");
const windSpeed=document.querySelector("#wind-speed");
const locationNotFound=document.querySelector(".location-not-found");
const weatherBody=document.querySelector(".weather-body");


async function checkWeather(city){
    const api_key="ef29287c2592a3f4c3d6160de76e3cfd"; 
    const url= `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    const weather_data= await fetch(`${url}`) .then(response=>response.json())
    console.log(weather_data); 



    if(weather_data.cod === "404"){
        locationNotFound.style.display = "flex";
        weatherBody.style.display = "none";
        return;   
}    

    weatherBody.style.display = "flex";
    locationNotFound.style.display = "none";    
    temperature.innerHTML=`${Math.round(weather_data.main.temp-273.15)}°C`;
    description.innerHTML=`${weather_data.weather[0].description}`;
    humidity.innerHTML=`${weather_data.main.humidity}%`;
    windSpeed.innerHTML=`${weather_data.wind.speed} Km/h`;

    switch(weather_data.weather[0].main){
        case "Clouds":
            weatherImg.src="images/cloud.png";
            break;
        case "Clear":
            weatherImg.src="images/clear.png";
            break;
        case "Rain":
            weatherImg.src="images/rain.png";
            break;      
        case "Mist":
            weatherImg.src="images/mist.png";
            break;
        case "Snow":
            weatherImg.src="images/snow.png";
            break;
        
        
        
    }


}

searchbtn.addEventListener("click", ()=>{
    checkWeather(inputBox.value);
    localStorage.setItem("lastCity", inputBox.value);
})

window.addEventListener("load", () => {
    const savedCity = localStorage.getItem("lastCity");

    if (savedCity) {
        inputBox.value = savedCity; // show in input box
        checkWeather(savedCity);    // fetch weather again
    }
});