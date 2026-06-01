<!DOCTYPE html>
<html>
<head>
  <title>Buggy SF Weather</title>
  <style>
    body { font-family: Arial; padding: 40px; background: #dff3ff; }
    .card { background: white; padding: 24px; border-radius: 12px; max-width: 360px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>San Francisco Weather</h1>
    <p id="time">Loading time...</p>
    <p id="weather">Loading weather...</p>
  </div>

  <script>
    // Bug #1: Time never updates after initial load
    function showTime() {
      const now = new Date();
      document.getElementById("time").textContent =
        "Local time: " + now.toLocaleTimeString("en-US", {
          timeZone: "America/Los_Angeles"
        });
    }

    showTime();

    async function getWeather() {
      // San Francisco coordinates
      const lat = 37.7749;
      const lon = -122.4194;

      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );

        const data = await res.json();

        // Bug #2: Says Fahrenheit, but Open-Meteo returns Celsius by default
        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;

        document.getElementById("weather").textContent =
          `Temperature: ${temp}°F, Wind: ${wind} mph`;

      } catch (err) {
        // Bug #3: Error message is not very helpful
        document.getElementById("weather").textContent = "Something broke.";
      }
    }

    getWeather();
  </script>
</body>
</html>
