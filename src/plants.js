import { ajouterPlants, supprimerPlants,modifierPlants } from "./cruds.js"
import { afficherKpis } from "./kpis.js"
let from = document.querySelector("#form")
let name = document.querySelector("#name")
let namesc= document.querySelector("#namesc")
let Category= document.querySelector("#Category")
let expo= document.querySelector("#expo")
let water= document.querySelector("#water")
let quantityForm = document.querySelector("#quantity")
let Price= document.querySelector("#Price")
let img = document.querySelector("#img")
let btn = document.querySelector(".btn")
let valider = document.querySelector("#valider")
let plantIdEnModification = null;


btn.addEventListener("click", () =>{
  from.hidden = false
})


export function afficherCard(data){
  
  const div = document.querySelector(".box-card")
  div.textContent = ""

for (let i = 0; i < data.plants.length; i++) {
  let photo = document.createElement("img")
  let h3 = document.createElement("h3")
  let scientificName = document.createElement("p")
  let category = document.createElement("p")
  let exposition = document.createElement("p")
  let watering = document.createElement("p")
  let quantity = document.createElement("p")
  let prix = document.createElement("p")
  let modi = document.createElement("button")
  let suppr = document.createElement("button")
  let card = document.createElement("nav")
  let boxBtn = document.createElement("div")
  
  if(data.plants[i].quantity <= 5){
  const badge = document.createElement("span");
  badge.textContent = "Stock critique"
  badge.className = "badge"
  card.append(badge);
  }
  div.appendChild(card)
    photo.src= data.plants[i].image;
    h3.textContent = data.plants[i].name
    scientificName.textContent=data.plants[i].scientificName
    category.textContent = data.plants[i].category
    prix.textContent = data.plants[i].price + " DH"
    exposition.textContent = "Exposition : "+data.plants[i].exposition
    watering.textContent = "Watering : "+data.plants[i].watering
    quantity.textContent = "Quantity : "+data.plants[i].quantity
    prix.className = "prix"
    boxBtn.className= "boxBtn"
    h3.className = "h3"
    modi.className = "modi"
    suppr.className = "suppr"
    card.className = "card"
    scientificName.className ="scientificName"
    category.className = "category"
    exposition.className ="exposition"
    watering.className = "watering"
    quantity.className = "quantity"
    suppr.textContent = "Supprimer"
    modi.textContent = "Modifier"
    boxBtn.append(modi,suppr)
    const plantId = data.plants[i].id
    suppr.type = "button"
    suppr.dataset.plantId = data.plants[i].id
    suppr.addEventListener("click", ()=> {
      supprimerPlants(data,suppr.dataset.plantId)
      afficherCard(data)
      afficherKpis(data.plants)
    })
    modi.type = "button"
    modi.addEventListener("click", ()=>{
      let plante = data.plants[i]
      plantIdEnModification = plante.id
    name.value = plante.name;
    namesc.value = plante.scientificName;
    Category.value = plante.category;
    expo.value = plante.exposition;
    water.value = plante.watering;
    quantityForm.value = plante.quantity;
    Price.value = plante.price;
    img.value = plante.image;
    
    from.hidden = false 
    valider.textContent = "Modifier"
    })
    card.append(photo, h3,scientificName, category,exposition,watering,quantity ,prix,boxBtn);
    div.appendChild(card) 
    if(data.plants[i].exposition === "Plein soleil"){
      exposition.textContent += "☀️"
    }else if(data.plants[i].exposition === "Mi-ombre"){
      exposition.textContent += "🌤️"
    }else if(data.plants[i].exposition==="Ombre"){
      exposition.textContent +="🌥️"
    }else if(data.plants[i].exposition === "Lumière indirecte"){
      exposition.textContent += "🪟"
    }
    if(data.plants[i].watering === "Faible"){
      watering.textContent += "💧"
    }else if(data.plants[i].watering === "Modéré"){
      watering.textContent += "💧💧"
    }else if(data.plants[i].watering === "Fréquent"){
      watering.textContent += "💧💧💧"
    }
  }
}


export function gererFormulaire (data){

from.addEventListener("submit", (e) => {
  e.preventDefault()
  const nouvellePlante = {
    name: name.value,
    scientificName: namesc.value,
    category: Category.value,
    exposition: expo.value,
    watering: water.value,
    quantity: Number(quantityForm.value),
    price: Number(Price.value),
    image: img.value
};
if(plantIdEnModification !== null){
  modifierPlants(data, plantIdEnModification, nouvellePlante)
  plantIdEnModification=null
  valider.textContent = "valider"
}else{
  ajouterPlants(data, nouvellePlante)

}
afficherCard(data)
afficherKpis(data.plants);
from.reset()
from.hidden = true
})
}

export function rechercherPlants(plants, recherche){
  const texte = recherche.toLowerCase();

  return {
    plants: plants.filter(plant =>
      plant.name.toLowerCase().includes(texte) ||
      plant.scientificName.toLowerCase().includes(texte)
    )
  };
}
export function filtrerParCategorie(plants, categorie) {
  return plants.filter(plant =>
    categorie === "" || plant.category === categorie
  );
}

export function trierPlantes(plants, critere) {
  const resultat = [...plants];

  if (critere === "name") {
    resultat.sort((a, b) => a.name.localeCompare(b.name));
  } else if (critere === "price-asc") {
    resultat.sort((a, b) => a.price - b.price);
  } else if (critere === "price-desc") {
    resultat.sort((a, b) => b.price - a.price);
  } else if (critere === "quantity") {
    resultat.sort((a, b) => a.quantity - b.quantity);
  }

  return resultat;
}