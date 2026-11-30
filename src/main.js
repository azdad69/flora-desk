const div = document.querySelector(".box-card") 
async function chargerPlantes() {
  const response = await fetch("./data/plants-6b0d32d85833e672994559.json");

  const data = await response.json();
  for (let i = 0; i < data.plants.length; i++) {
    let p = document.createElement("img")
    let h3 = document.createElement("h3")
    let prix = document.createElement("p")
    let card = document.createElement("nav")
    p.src=data.plants[i].image;
    h3.textContent = data.plants[i].name
    prix.textContent = data.plants[i].price + " DH"
    card.className = "card"
    div.appendChild(card)
    card.appendChild(p);
    card.appendChild(h3);
    card.appendChild(prix);
  }
}
chargerPlantes()
