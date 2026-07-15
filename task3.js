// Task 3 - Weather App with Async/Await

async function getWeather(city) {
  try {
    if (!city) {
      throw new Error("City name is missing.");
    }

    const response = await fetch(`https://wttr.in/${city}?format=j1`);

    if (!response.ok) {
      throw new Error("Unable to fetch weather data.");
    }

    const data = await response.json();

    const temperature = data.current_condition[0].temp_C;

    console.log(`Current temperature in ${city}: ${temperature}°C`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  } finally {
    console.log("Weather check complete.\n");
  }
}

// Test with a valid city
getWeather("Islamabad");

// Test error path
getWeather("");