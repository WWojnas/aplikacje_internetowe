function showWeather(cw, fc, isTest){
    var currentWeatherElement = document.getElementById("current-weather");
    var FiveDayForecastElement = document.getElementById("forecast");
    currentWeatherElement.innerHTML = ""
    FiveDayForecastElement.innerHTML = ""

    var h1Current = document.createElement("h1")
    h1Current.innerText = "Aktualna pogoda"
    currentWeatherElement.appendChild(h1Current)

    var h1Forecast = document.createElement("h1")
    h1Forecast.innerText = "Prognoza na 5 dni"
    FiveDayForecastElement.appendChild(h1Forecast);


    if(isTest){
        cw = mimicCurrent;
        fc = mimicForecast;
    }
    
    console.log("cw: ", cw)
    console.log("fc: ", fc)

    var currentDiv = document.createElement("div");
    currentDiv.setAttribute("class","entry");
    
    var currentDivIcon = document.createElement("div") 
    currentDivIcon.setAttribute("class","icon")
    
    var currentDivIconImg = document.createElement("img")
    currentDivIconImg.src = `https://openweathermap.org/img/wn/${cw.weather[0].icon}@2x.png`
    
    currentDivIcon.appendChild(currentDivIconImg)
    currentDiv.appendChild(currentDivIcon);

    
    var currentDivInfo = document.createElement("div");
    currentDivInfo.setAttribute("class","info")

    var currentDivInfoTemp = document.createElement("div");
    currentDivInfoTemp.setAttribute("class","temp")
    currentDivInfoTemp.innerText = "Temperatura: " + (cw.main.temp - 273.15 ).toFixed(2) + " °C" 
    currentDivInfo.appendChild(currentDivInfoTemp)

    var currentDivInfoFeelsTemp = document.createElement("div");
    currentDivInfoFeelsTemp.setAttribute("class","feels-like-temp")
    currentDivInfoFeelsTemp.innerText = "Odczuwalna: " + (cw.main.feels_like - 273.15 ).toFixed(2) + " °C" 
    currentDivInfo.appendChild(currentDivInfoFeelsTemp)

    var currentDivInfoDesc = document.createElement("div");
    currentDivInfoDesc.setAttribute("class","desc")
    currentDivInfoDesc.innerText = "Opis: " + cw.weather[0].description 
    currentDivInfo.appendChild(currentDivInfoDesc)

    currentDiv.appendChild(currentDivInfo);

    currentWeatherElement.appendChild(currentDiv);

    for(entry in fc.list){
        var forecastDiv = document.createElement("div");
        forecastDiv.setAttribute("class","entry");
        
        var forecastDivIcon = document.createElement("div") 
        forecastDivIcon.setAttribute("class","icon")
        
        var forecastDivIconImg = document.createElement("img")
        forecastDivIconImg.src = `https://openweathermap.org/img/wn/${fc.list[entry].weather[0].icon}@2x.png`
        
        forecastDivIcon.appendChild(forecastDivIconImg)
        forecastDiv.appendChild(forecastDivIcon);
    
        
        var forecastDivInfo = document.createElement("div");
        forecastDivInfo.setAttribute("class","info")
    
        var forecastDivInfoDate = document.createElement("div");
        forecastDivInfoDate.setAttribute("class","date");
        forecastDivInfoDate.innerText = fc.list[entry].dt_txt
        forecastDivInfo.appendChild(forecastDivInfoDate);

        var forecastDivInfoTemp = document.createElement("div");
        forecastDivInfoTemp.setAttribute("class","temp")
        forecastDivInfoTemp.innerText = "Temperatura: " + (fc.list[entry].main.temp - 273.15 ).toFixed(2) + " °C" 
        forecastDivInfo.appendChild(forecastDivInfoTemp)
    
        var forecastDivInfoFeelsTemp = document.createElement("div");
        forecastDivInfoFeelsTemp.setAttribute("class","feels-like-temp")
        forecastDivInfoFeelsTemp.innerText = "Odczuwalna: " + (fc.list[entry].main.feels_like - 273.15 ).toFixed(2) + " °C" 
        forecastDivInfo.appendChild(forecastDivInfoFeelsTemp)
    
        var forecastDivInfoDesc = document.createElement("div");
        forecastDivInfoDesc.setAttribute("class","desc")
        forecastDivInfoDesc.innerText = "Opis: " + fc.list[entry].weather[0].description 
        forecastDivInfo.appendChild(forecastDivInfoDesc)
    
        forecastDiv.appendChild(forecastDivInfo);
    
        FiveDayForecastElement.appendChild(forecastDiv);
    }    

}


async function getWeather() {
    var city = document.getElementById("search-bar").value;
    console.log("wpisane miasto: ", city);
    var geoData = null
    
    try{
        var response = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${apiKey}`)
        if(!response.ok){
            throw new Error (`nie udało się wysłać zapytania: ${response.status}`);
        }
        geoData = await response.json();
    }catch (error){
        alert(error.message);
        console.log("koniec 1")
        return;
    }

    console.log("geoData: ",geoData)

    var currentWeather = null;
    var request = new XMLHttpRequest();
    request.onload = function () {
        if (this.status === 200) {
            currentWeather = JSON.parse(this.responseText);
            console.log("currentWeather:", currentWeather);
        }
    };
    request.open("GET",`https://api.openweathermap.org/data/2.5/weather?lat=${geoData[0].lat}&lon=${geoData[0].lon}&appid=${apiKey}&lang=pl`)
    request.send();
    
    var forecast = null
    try{
        var response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${geoData[0].lat}&lon=${geoData[0].lon}&appid=${apiKey}&lang=pl`);
        if(!response.ok){
            throw new Error(`nie udało sie wysłać zapytania: ${response.status}`);
        }
        forecast = await response.json();
    }catch(error){
        alert(error.message);
        console.log("koniec 3")
        return;
    }
    console.log("forecast: ", forecast);

    showWeather(await currentWeather, forecast, false)
}