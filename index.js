// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2601-FTB-CT-WEB-PT-TRISTYN"; // Make sure to change this!
const API = BASE + COHORT;

async function fetchAllPlayers() {
    const response = await fetch (`${API}/players`);
    const json = await response.json();
    return json.data.players; // return the array
}


async function renderRoster() {
    const players = await fetchAllPlayers();
    const playerList = document.getElementById("player-list")

    playerList.innerHTML = ""; //to clear anyhting thats there

    players.forEach(function(player){
        const card = document.createElement("div");
        card.className = "player-card";
        card.innerHTML = `
        <img src="${player.imageUrl}" alt="${player.name}" />
        <h3>${player.name}</h3>
        `;
        card.addEventListener("click", function(){
            renderPlayerDetail(player.id)
        });

        playerList.appendChild(card);
    });
}
renderRoster();
// alt means alterniative text its a description of the image - instead of a broken image icon the user sees a text description 
async function renderPlayerDetail(id) {
    const response = await fetch (`${API}/players/${id}`);
    const json = await response.json();
    const player = json.data.player;

    const playerDetail = document.getElementById("player-detail");

    playerDetail.innerHTML = `
  <img class="detail-img" src="${player.imageUrl}" alt="${player.name}" />
  <div class="detail-body">
    <div class="detail-name">${player.name}</div>
    <div class="detail-stats">
      <div class="stat-box">
        <div class="stat-label">ID</div>
        <div class="stat-value">#${player.id}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Breed</div>
        <div class="stat-value">${player.breed}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Status</div>
        <div class="stat-value">${player.status}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Team</div>
        <div class="stat-value">${player.team ? player.team.name : "Unassigned"}</div>
      </div>
    </div>
    <button class="btn-remove" id="remove-btn">Remove from Roster 🗑️</button>
  </div>
`;
    document.getElementById("remove-btn").addEventListener("click", async function() { await removePlayer(player.id);
});
}



async function removePlayer(id){
    await fetch(`${API}/players/${id}`, {
     method: "DELETE"
     });

document.getElementById("player-detail").innerHTML = `
     <p> click a player to see more info </p>
`;

await renderRoster();
 }

const form = document.getElementById("add-player-form");

form.addEventListener("submit", async function(event){
    event.preventDefault(); 

    const name = document.getElementById("input-name").value;
    const breed = document.getElementById("input-breed").value;

    await addPlayer({ name, breed})
});


async function addPlayer(playerObj) {
  await fetch(`${API}/players`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(playerObj)
  });
document.getElementById("input-name").value = "";
document.getElementById("input-breed").value = "";

await renderRoster();
}