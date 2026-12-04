function connect() {
    
    var name = document.getElementById("countryBox").value;
    var url = `https://countries.dev/name/${encodeURIComponent(name)}`;
    fetch(url)
    .then(res => res.json())
    .then(data => display(data));
}

function display(data) {
    var area = document.getElementById("showArea");
    var message = document.getElementById("message");

    area.textContent = "";
    message.textContent = "";

    
    if (data.status == 404) {
        message.textContent = "Country not found";
        return;
    }

    for (var i = 0; i < data.length; i++) {
        var country = data[i];

        
        var capital = "N/A";
        if (country.capital) {
            capital = country.capital;
        }

        var newDiv = document.createElement("div");
        newDiv.classList.add("card");
        newDiv.innerHTML = `
            <img src="${country.flags.png}">
            <h3>${country.name}</h3>
            Capital: ${capital} <br>
            Region: ${country.region} <br>
            Population: ${country.population} <br><br>
            <button onclick="showWeather(${country.latlng[0]}, ${country.latlng[1]}, ${i})">More Details</button>
            <div class="weather" id="weather${i}"></div>
        `;

        area.appendChild(newDiv);
    }
}

function showWeather(lat, lon, i) {
    var url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;

    fetch(url)
    .then(res => res.json())
    .then(data => {
        var box = document.getElementById("weather" + i);
        box.innerHTML = `
            Temperature: ${data.current.temperature_2m} °C <br>
            Humidity: ${data.current.relative_humidity_2m} % <br>
            Wind: ${data.current.wind_speed_10m} km/h
        `;
    });
}