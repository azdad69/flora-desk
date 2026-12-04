export function ajouterPlants (data, nouvellePlante){

    let index = data.plants.length - 1 
    let lastone = data.plants[index].id
    let id = Number(lastone.slice(4)) + 1 
    data.plants.push({
        "id" : "plt-"+String(id).padStart(3,"0"),
      "name": nouvellePlante.name,
      "scientificName": nouvellePlante.scientificName,
      "category": nouvellePlante.category,
      "exposition": nouvellePlante.exposition,
      "watering": nouvellePlante.watering,
      "quantity": nouvellePlante.quantity,
      "price": nouvellePlante.price,
      "image": nouvellePlante.image

    })
}

export function supprimerPlants(data, plantId){
  data.plants = data.plants.filter(
    plant => plant.id !==plantId
  )
}