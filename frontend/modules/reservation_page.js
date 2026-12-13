import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them
  // Place holder for functionality to work in the Stubs
  try {
    const response = await fetch(`${config.backendEndpoint}/reservations`);

    if (!response.ok) {
      throw new Error("Failed to fetch reservations");
    }

    const reservations = await response.json();

    return reservations;
  } catch (error) {
    return null;
  }
}

//Function to add reservations to the table. Also; in case of no reservations, display the no-reservation-banner, else hide it.
function addReservationToTable(reservations) {
  // TODO: MODULE_RESERVATIONS
  // 1. Add the Reservations to the HTML DOM so that they show up in the table
  //Conditionally render the no-reservation-banner and reservation-table-parent
  /*
    Iterating over reservations, adding it to table (into div with class "reservation-table") and link it correctly to respective adventure
    The last column of the table should have a "Visit Adventure" button with id=<reservation-id>, class=reservation-visit-button and should link to respective adventure page

    Note:
    1. The date of adventure booking should appear in the format D/MM/YYYY (en-IN format) Example:  4/11/2020 denotes 4th November, 2020
    2. The booking time should appear in a format like 4 November 2020, 9:32:31 pm
  */
  const banner = document.getElementById("no-reservation-banner");
  const tableParent = document.getElementById("reservation-table-parent");
  const table = document.getElementById("reservation-table");

  table.innerHTML = "";

  if (!reservations || reservations.length === 0) {
    banner.style.display = "block";
    tableParent.style.display = "none";
    return;
  }

  banner.style.display = "none";
  tableParent.style.display = "block";

  reservations.forEach((reservation) => {
    const row = document.createElement("tr");

    const adventureLink = `../detail/?adventure=${reservation.adventure}`;

    const date = new Date(reservation.date);
    const bookingTime = new Date(reservation.time);

    const formattedDate = date.toLocaleDateString("en-IN");

    const formattedBookingTime = `${bookingTime.getDate()} ${bookingTime.toLocaleString(
      "en-IN",
      { month: "long" }
    )} ${bookingTime.getFullYear()}, ${bookingTime.toLocaleString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })}`;

    row.innerHTML = `
        <td id="${reservation.id}">
          <a href="${adventureLink}">
            ${reservation.id}
          </a>
        </td>
        <td>${reservation.name}</td>
        <td>${reservation.adventureName}</td>
        <td>${reservation.person}</td>
        <td>${formattedDate}</td>
        <td>${reservation.price}</td>
        <td>${formattedBookingTime}</td>
        <td>
          <a
            id="${reservation.id}-visit"
            class="reservation-visit-button"
            href="${adventureLink}"
          >
            Visit Adventure
          </a>
        </td>
      `;

    table.appendChild(row);
  });
}

export { fetchReservations, addReservationToTable };
