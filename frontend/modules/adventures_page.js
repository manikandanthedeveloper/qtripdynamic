import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  // TODO: MODULE_ADVENTURES
  // 1. Extract the city id from the URL's Query Param and return it
  const params = new URLSearchParams(search);
  return params.get("city");
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // TODO: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data
  if (!city) {
    city = "bengaluru";
  }

  try {
    const response = await fetch(
      `${config.backendEndpoint}/adventures?city=${encodeURIComponent(city)}`
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    return null;
  }
}

//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM
  if (!Array.isArray(adventures)) {
    console.error("Invalid adventures data:", adventures);
    return;
  }

  adventures.forEach((adventure) => {
    const parent = document.getElementById("data");

    const card = document.createElement("div");

    card.className = "col-6 col-lg-3 mb-4";

    card.innerHTML = `
      <a href="detail/?adventure=${adventure.id}" id="${adventure.id}">
        <div class="activity-card">
          <img
            src="${adventure.image}"
            class="activity-card-image"
            alt="${adventure.name}"
          />

          <div class="activity-card-text">
            <h5>${adventure.name}</h5>
            <p>₹${adventure.costPerHead}</p>
            <p>${adventure.duration} Hours</p>
          </div>

          <div class="category-banner">
            ${adventure.category}
          </div>
        </div>
      </a>
    `;

    parent.appendChild(card);
  });
}

//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
  return list.filter((adventure) => {
    return adventure.duration >= low && adventure.duration <= high;
  });
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
  return list.filter((adventure) => {
    return categoryList.includes(adventure.category);
  });
}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods

  // Place holder for functionality to work in the Stubs
  let filteredList = list;

  // Apply duration filter
  if (filters.duration !== "") {
    const durationRange = filters.duration.split("-");

    const low = Number(durationRange[0]);
    const high = Number(durationRange[1]);

    filteredList = filterByDuration(filteredList, low, high);
  }

  // Apply category filter
  if (filters.category.length > 0) {
    filteredList = filterByCategory(filteredList, filters.category);
  }

  return filteredList;
}

//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage

  localStorage.setItem("filters", JSON.stringify(filters));

  return true;
}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object

  const filters = localStorage.getItem("filters");
  // Place holder for functionality to work in the Stubs

  return filters ? JSON.parse(filters) : null;
}

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM

function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills
  // Update duration dropdown
  document.getElementById("duration-select").value = filters.duration;

  // Get category list container
  const categoryList = document.getElementById("category-list");

  // Clear existing pills
  categoryList.textContent = "";

  // Generate category pills
  filters.category.forEach((category) => {
    const pill = document.createElement("div");

    pill.className = "category-filter";

    pill.textContent = category;

    categoryList.appendChild(pill);
  });
}
export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
