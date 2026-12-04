import { afficherCard, gererFormulaire }from "./plants.js";
import { afficherKpis } from "./kpis.js";
export async function chargerPlantes() {
  const response = await fetch("./data/plants-6b0d32d85833e672994559.json");

  const data = await response.json();
  
  return data
}
const data =  await chargerPlantes()
afficherCard(data)
gererFormulaire(data)
afficherKpis(data.plants)

