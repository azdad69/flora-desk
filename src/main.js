import { afficherCard, gererFormulaire, rechercherPlants, filtrerParCategorie, trierPlantes }from "./plants.js";
import { afficherKpis } from "./kpis.js";
import { rechercherMeteo } from "./weather.js";
export async function chargerPlantes() {
  const response = await fetch("./data/plants-6b0d32d85833e672994559.json");

  const data = await response.json();
  
  return data
}
const data =  await chargerPlantes()
afficherCard(data)
gererFormulaire(data)
afficherKpis(data.plants)

let inputRecherche = document.querySelector(".search")
inputRecherche.addEventListener("input",(event)=>{
  const resultat =rechercherPlants(data.plants, event.target.value)
afficherCard(resultat)
})
const categoryFilter = document.querySelector("#category-filter");
const sort = document.querySelector("#sort");

function actualiserPlantes() {
  let resultat = filtrerParCategorie(data.plants, categoryFilter.value);

  resultat = trierPlantes(resultat, sort.value);

  afficherCard({ plants: resultat });
  afficherKpis(resultat);
}

categoryFilter.addEventListener("change", actualiserPlantes);
sort.addEventListener("change", actualiserPlantes);


const weatherForm = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city");

const loader = document.querySelector("#weather-loader");
const error = document.querySelector("#weather-error");
const result = document.querySelector("#weather-result");

const weatherCity = document.querySelector("#weather-city");
const temperature = document.querySelector("#temperature");
const wind = document.querySelector("#wind");
const humidity = document.querySelector("#humidity");

weatherForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  loader.hidden = false;
  error.hidden = true;
  result.hidden = true;

  try {
    const meteo = await rechercherMeteo(cityInput.value.trim());

    weatherCity.textContent = meteo.city;
    temperature.textContent = `Température : ${meteo.temperature} °C`;
    wind.textContent = `Vent : ${meteo.wind} km/h`;
    humidity.textContent = `Humidité : ${meteo.humidity} %`;

    result.hidden = false;

  } catch (err) {
    error.textContent = err.message;
    error.hidden = false;

  } finally {
    loader.hidden = true;
  }
});

