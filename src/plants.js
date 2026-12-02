export function afficherCard(data){

const div = document.querySelector(".box-card")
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
    photo.src= data.plants[i].image;
    h3.textContent = data.plants[i].name
    scientificName.textContent=data.plants[i].scientificName
    category.textContent = data.plants[i].category
    exposition.textContent = data.plants[i].exposition
    watering.textContent = data.plants[i].watering
    quantity.textContent = data.plants[i].quantity
    prix.textContent = data.plants[i].price + " DH"
    boxBtn.id = "boxBtn"
    modi.id = "modi"
    suppr.id = "suppr"
    modi.textContent = "Modifier"
    suppr.textContent = "Supprimer"
    card.className = "card"
    boxBtn.append(modi,suppr)
    card.append(photo, h3,scientificName, category,exposition,watering,quantity ,prix,boxBtn);
    div.appendChild(card) 
      if(data.plants[i].exposition === "Plein soleil"){
      exposition.textContent = "☀️ Plein soleil"
      }else if(data.plants[i].exposition === "Mi-ombre"){
        exposition.textContent = "🌤️ Mi-ombre"
      }else if(data.plants[i].exposition==="Ombre"){
        exposition.textContent ="🌥️ Ombre"
      }else if(data.plants[i].exposition === "Lumière indirecte"){
        exposition.textContent = "🪟 Lumière indirecte"
      }
      if(data.plants[i].watering === "Faible"){
        watering.textContent = "💧 Faible"
      }else if(data.plants[i].watering === "Modéré"){
        watering.textContent = "💧💧 Modéré"
      }else if(data.plants[i].watering === "Fréquent"){
        watering.textContent = "💧💧💧 Fréquent"
      }

}
}