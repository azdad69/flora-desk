
export async function rechercherMeteo(city) {
  // 1. Chercher les coordonnées de la ville
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`
  );

  if (!geoResponse.ok) {
    throw new Error("Erreur lors de la recherche de la ville");
  }

  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Ville introuvable");
  }

  const location = geoData.results[0];

  // 2. Récupérer la météo
  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`
  );

  if (!weatherResponse.ok) {
    throw new Error("Impossible de récupérer la météo");
  }

  const weatherData = await weatherResponse.json();

  return {
    city: location.name,
    temperature: weatherData.current.temperature_2m,
    humidity: weatherData.current.relative_humidity_2m,
    wind: weatherData.current.wind_speed_10m
  };
}
