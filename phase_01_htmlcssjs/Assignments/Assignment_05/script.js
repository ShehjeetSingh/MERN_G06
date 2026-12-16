// fake database on the "server"
const weatherDB = {
  Chandigarh: { temp: 14, humidity: 62, sky: "Foggy" },
  Rajpura: { temp: 15, humidity: 58, sky: "Clear" },
  Delhi: { temp: 17, humidity: 70, sky: "Smoggy" }
};

// returns a Promise that resolves after 1.5 s, or rejects if the city is unknown
function fetchWeather(city) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (weatherDB[city]) resolve({ city, ...weatherDB[city] });
      else reject(new Error(`No weather data found for "${city}"`));
    }, 1500);
  });
}

function getAdvice(temp) {
  return new Promise(resolve => {
    setTimeout(() => resolve(temp < 16 ? "Wear a jacket." : "Light clothes are fine."), 500);
  });
}

const out = document.getElementById("out");

async function showWeather() {
  const city = document.getElementById("city").value;
  out.textContent = `Fetching weather for ${city}...`;

  try {
    const data = await fetchWeather(city);     // waits for the first promise
    const advice = await getAdvice(data.temp); // then waits for the second
    out.innerHTML = `<span class="ok">Weather in ${data.city}</span>
Temperature : ${data.temp} °C
Humidity    : ${data.humidity}%
Sky         : ${data.sky}
Advice      : ${advice}`;
    console.log(data, advice);
  } catch (error) {
    out.innerHTML = `<span class="bad">Error: ${error.message}</span>`;
    console.error(error);
  } finally {
    console.log("Request finished");
  }
}

document.getElementById("getBtn").addEventListener("click", showWeather);
