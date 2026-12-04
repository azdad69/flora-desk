const totalPlants = document.querySelector(".total-plants");
const totalQuantity= document.querySelector(".total-quantity");
const totalDH =document.querySelector(".total-dh");

export function afficherKpis(plants) {
    totalPlants.textContent= plants.length;
    const quantity= plants.reduce((total,plant)=>{
  return total + plant.quantity;
}, 0);
totalQuantity.textContent= quantity;
const total= plants.reduce((sum ,plant) =>{
    return sum+ plant.price * plant.quantity
},0)
totalDH.textContent = total;
}