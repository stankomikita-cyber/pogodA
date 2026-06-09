if("serviceWorker" in navigator){
navigator.serviceWorker.register("sw.js");
}

const icons={
0:"☀️",
1:"🌤️",
2:"⛅",
3:"☁️",
45:"🌫️",
48:"🌫️",
51:"🌦️",
53:"🌦️",
55:"🌧️",
61:"🌧️",
63:"🌧️",
65:"⛈️",
71:"❄️",
73:"❄️",
75:"❄️",
95:"⛈️"
};

async function loadWeather(lat,lon,cityName=""){

const url=
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;

const response=await fetch(url);
const data=await response.json();

const current=data.current;

document.getElementById("currentWeather").innerHTML=`
<h1>${cityName}</h1>

<div style="font-size:90px">
${icons[current.weather_code]||"🌍"}
</div>

<div class="temp">
${Math.round(current.temperature_2m)}°C
</div>

<p>💨 Ветер: ${current.wind_speed_10m} км/ч</p>
<p>💧 Влажность: ${current.relative_humidity_2m}%</p>
`;

let hourlyHTML="";

for(let i=0;i<24;i++){

const time=new Date(data.hourly.time[i]);

hourlyHTML+=`
<div class="hourCard">
<div>${time.getHours()}:00</div>
<div>${icons[data.hourly.weather_code[i]]||"🌍"}</div>
<div>${Math.round(data.hourly.temperature_2m[i])}°</div>
</div>
`;
}

document.getElementById("hourly").innerHTML=hourlyHTML;

let dailyHTML="";

for(let i=0;i<7;i++){

const date=new Date(data.daily.time[i]);

dailyHTML+=`
<div class="dayCard">
<div>
${date.toLocaleDateString('ru-RU',{weekday:'short'})}
</div>

<div style="font-size:40px">
${icons[data.daily.weather_code[i]]||"🌍"}
</div>

<div>${Math.round(data.daily.temperature_2m_max[i])}°</div>
<div>${Math.round(data.daily.temperature_2m_min[i])}°</div>
</div>
`;
}

document.getElementById("daily").innerHTML=dailyHTML;

const effect=document.getElementById("weatherEffect");

if([51,53,55,61,63,65].includes(current.weather_code)){
effect.className="rain";
}else{
effect.className="";
}
}

async function searchWeather(){

const city=document.getElementById("cityInput").value;

const geo=await fetch(
`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
);

const geoData=await geo.json();

if(!geoData.results){
alert("Город не найден");
return;
}

const place=geoData.results[0];

loadWeather(
place.latitude,
place.longitude,
place.name
);
}

function getCurrentLocation(){

navigator.geolocation.getCurrentPosition(
position=>{

loadWeather(
position.coords.latitude,
position.coords.longitude,
"Ваше местоположение"
);

},
()=>alert("Нет доступа к геолокации")
);
}

getCurrentLocation();