import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  const params = new URLSearchParams(search);
  // Place holder for functionality to work in the Stubs
  return params.get("adventure");
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  // Place holder for functionality to work in the Stubs
  try {
    const response = await fetch(
      `${config.backendEndpoint}/adventures/detail?adventure=${adventureId}`
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const adventure = await response.json();

    return adventure;
  } catch (error) {
    return null;
  }
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
  if (!adventure) return;

  document.getElementById("adventure-name").textContent = adventure.name;

  document.getElementById("adventure-subtitle").textContent =
    adventure.subtitle;

  document.getElementById("adventure-content").innerHTML = adventure.content;

  document.getElementById("reservation-person-cost").textContent =
    adventure.costPerHead;

  const gallery = document.getElementById("photo-gallery");

  gallery.innerHTML = "";

  adventure.images.forEach((image) => {
    const img = document.createElement("img");

    img.src = image;
    img.className = "activity-card-image";
    img.alt = adventure.name;

    gallery.appendChild(img);
  });
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure
  const gallery = document.getElementById("photo-gallery");

  // Clear existing images
  gallery.innerHTML = "";

  if (!images || images.length === 0) return;

  // Create carousel container
  const carousel = document.createElement("div");
  carousel.id = "adventureCarousel";
  carousel.className = "carousel slide";
  carousel.setAttribute("data-bs-ride", "carousel");

  // Create carousel indicators
  const indicators = document.createElement("div");
  indicators.className = "carousel-indicators";

  // Create carousel inner container
  const carouselInner = document.createElement("div");
  carouselInner.className = "carousel-inner";

  images.forEach((image, index) => {
    // Create carousel item
    const carouselItem = document.createElement("div");

    carouselItem.className =
      index === 0 ? "carousel-item active" : "carousel-item";

    // Create image
    const img = document.createElement("img");
    img.src = image;
    img.className = "d-block w-100 activity-card-image";
    img.alt = "Adventure image";

    carouselItem.appendChild(img);
    carouselInner.appendChild(carouselItem);

    // Create indicator button
    const indicator = document.createElement("button");
    indicator.type = "button";
    indicator.setAttribute("data-bs-target", "#adventureCarousel");
    indicator.setAttribute("data-bs-slide-to", index);
    indicator.setAttribute("aria-label", `Slide ${index + 1}`);

    if (index === 0) {
      indicator.className = "active";
      indicator.setAttribute("aria-current", "true");
    }

    indicators.appendChild(indicator);
  });

  // Previous button
  const previousButton = document.createElement("button");
  previousButton.className = "carousel-control-prev";
  previousButton.type = "button";
  previousButton.setAttribute("data-bs-target", "#adventureCarousel");
  previousButton.setAttribute("data-bs-slide", "prev");

  previousButton.innerHTML = `
    <span class="carousel-control-prev-icon"></span>
    <span class="visually-hidden">Previous</span>
  `;

  // Next button
  const nextButton = document.createElement("button");
  nextButton.className = "carousel-control-next";
  nextButton.type = "button";
  nextButton.setAttribute("data-bs-target", "#adventureCarousel");
  nextButton.setAttribute("data-bs-slide", "next");

  nextButton.innerHTML = `
    <span class="carousel-control-next-icon"></span>
    <span class="visually-hidden">Next</span>
  `;

  // Append all elements
  carousel.appendChild(indicators);
  carousel.appendChild(carouselInner);
  carousel.appendChild(previousButton);
  carousel.appendChild(nextButton);

  gallery.appendChild(carousel);
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  const availablePanel = document.getElementById("reservation-panel-available");

  const soldOutPanel = document.getElementById("reservation-panel-sold-out");

  const personCost = document.getElementById("reservation-person-cost");

  personCost.innerHTML = String(adventure.costPerHead);

  if (adventure.available) {
    availablePanel.style.display = "block";
    soldOutPanel.style.display = "none";
  } else {
    availablePanel.style.display = "none";
    soldOutPanel.style.display = "block";
  }
}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  const totalCost = adventure.costPerHead * persons;

  document.getElementById("reservation-cost").innerHTML = String(totalCost);
}

//Implementation of reservation form submission
function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
  const form = document.getElementById("myForm");

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    // Capture form values using name attributes
    const name = form.elements.namedItem("name").value;
    const date = form.elements.namedItem("date").value;
    const person = form.elements.namedItem("person").value;

    // Prepare request body
    const requestBody = {
      name: name,
      date: date,
      person: person,
      adventure: adventure.id,
    };

    try {
      const response = await fetch(
        `${config.backendEndpoint}/reservations/new`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );

      if (response.ok) {
        alert("Success!");
      } else {
        alert("Failed!");
      }
    } catch (error) {
      alert("Failed!");
    }
  });
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  const reservedBanner = document.getElementById("reserved-banner");

  if (adventure.reserved) {
    reservedBanner.style.display = "block";
  } else {
    reservedBanner.style.display = "none";
  }
}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
