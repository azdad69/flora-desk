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

