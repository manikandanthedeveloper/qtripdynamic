import config from "../conf/index.js";

async function init() {
  //Fetches list of all cities along with their images and description
  let cities = await fetchCities();
  console.log(config.backendEndpoint + "/cities");
  //Updates the DOM with the cities
  cities.forEach((key) => {
    addCityToDOM(key.id, key.city, key.description, key.image);
  });
}

//Implementation of fetch call
async function fetchCities() {
  // TODO: MODULE_CITIES
  // 1. Fetch cities using the Backend API and return the data
  // Fetch cities from backend API
  try {
    const response = await fetch(config.backendEndpoint + "/cities");

    const cities = await response.json();

    return cities;
  } catch (error) {
    return null;
  }
}

//Implementation of DOM manipulation to add cities
function addCityToDOM(id, city, description, image) {
  // TODO: MODULE_CITIES
  // 1. Populate the City details and insert those details into the DOM
  const container = document.getElementById("data");

  const card = document.createElement("div");

  card.className = "col-6 col-lg-3 mb-4";

  card.id = id;

  card.innerHTML = `
    <a href="pages/adventures/?city=${id}">
      <div class="tile">
        <img
          src="${image}"
          class="img-fluid"
          alt="${city}"
        />
        <div class="tile-text">
          <h5>${city}</h5>
          <p>${description}</p>
        </div>
      </div>
    </a>
  `;

  container.appendChild(card);
}

export { init, fetchCities, addCityToDOM };
