
/* =====================================
   HELPINGHANDS - DRIVE MANAGEMENT
   F1: Drive Catalog
   F2: Drive Filters
   F3: Drive Details and Shifts
===================================== */

let allDrives = [];
let selectedCause = "All";


// =====================================
// F1: LOAD DRIVES
// =====================================

async function loadDrives() {
    const driveGrid = document.getElementById("drive-grid");
    const loading = document.getElementById("drive-loading");

    try {
        loading.hidden = false;
        driveGrid.innerHTML = "";

        // Fetch drives from mock API
        allDrives = await getDrives();

        // Setup filters using available drive data
        setupDriveFilters();

        // Display drives
        applyDriveFilters();

    } catch (error) {
        console.error("Error loading drives:", error);
        showToast(error.message || "Unable to load drives.");

    } finally {
        loading.hidden = true;
    }
}


// =====================================
// F1: DISPLAY DRIVE CARDS
// =====================================

function displayDrives(driveList) {
    const driveGrid = document.getElementById("drive-grid");
    const noResults = document.getElementById("no-results");

    driveGrid.innerHTML = "";

    if (driveList.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    driveList.forEach(drive => {

        // Calculate total capacity
        const totalCapacity = drive.shifts.reduce(
            (total, shift) => total + shift.capacity, 0
        );

        // Calculate filled seats
        const filledSeats = drive.shifts.reduce(
            (total, shift) => total + shift.volunteers.length, 0
        );

        const availableSeats = totalCapacity - filledSeats;

        // Create drive card
        const card = document.createElement("article");
        card.className = "drive-card";

        card.innerHTML = `
            <img
                src="${drive.image}"
                alt="${drive.title}"
                class="drive-image"
            >

            <div class="drive-card-content">

                <span class="drive-cause">
                    ${drive.cause}
                </span>

                <h3>${drive.title}</h3>

                <p>
                    Date:
                    ${new Date(drive.date).toLocaleDateString("en-IN")}
                </p>

                <p>Location: ${drive.location}</p>

                <p>Shifts: ${drive.shifts.length}</p>

                <p>
                    Seats left:
                    <strong>
                        ${availableSeats > 0 ? availableSeats : "Full"}
                    </strong>
                </p>

                <button
                    type="button"
                    class="btn btn-primary view-drive-btn"
                    data-drive-id="${drive.id}"
                >
                    View Details
                </button>

            </div>
        `;

        // View details button
        card.querySelector(".view-drive-btn").addEventListener(
            "click",
            () => showDriveDetails(drive.id)
        );

        driveGrid.appendChild(card);
    });
}


// =====================================
// F2: SETUP DRIVE FILTERS
// =====================================

function setupDriveFilters() {

    const causeContainer = document.getElementById("cause-chips");
    const locationFilter = document.getElementById("location-filter");
    const skillFilter = document.getElementById("skill-filter");

    // Cause filter buttons
    const causes = [
        "All",
        ...new Set(allDrives.map(drive => drive.cause))
    ];

    causeContainer.innerHTML = "";

    causes.forEach(cause => {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = cause;
        button.className = "cause-chip";

        if (cause === selectedCause) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {

            selectedCause = cause;

            causeContainer.querySelectorAll("button").forEach(btn => {
                btn.classList.toggle(
                    "active",
                    btn.textContent === cause
                );
            });

            applyDriveFilters();
        });

        causeContainer.appendChild(button);
    });


    // Location filter options
    const locations = [
        ...new Set(allDrives.map(drive => drive.location))
    ];

    locationFilter.innerHTML =
        '<option value="">All Locations</option>';

    locations.forEach(location => {

        const option = document.createElement("option");

        option.value = location;
        option.textContent = location;

        locationFilter.appendChild(option);
    });


    // Skill filter options
    const skills = [
        ...new Set(allDrives.flatMap(drive => drive.skills))
    ];

    skillFilter.innerHTML =
        '<option value="">All Skills</option>';

    skills.forEach(skill => {

        const option = document.createElement("option");

        option.value = skill;
        option.textContent = skill;

        skillFilter.appendChild(option);
    });


    // Filter event listeners
    locationFilter.onchange = applyDriveFilters;
    skillFilter.onchange = applyDriveFilters;

    document.getElementById("date-from").onchange =
        applyDriveFilters;

    document.getElementById("date-to").onchange =
        applyDriveFilters;
}


// =====================================
// F2: APPLY DRIVE FILTERS
// =====================================

function applyDriveFilters() {

    const location =
        document.getElementById("location-filter").value;

    const skill =
        document.getElementById("skill-filter").value;

    const dateFrom =
        document.getElementById("date-from").value;

    const dateTo =
        document.getElementById("date-to").value;


    // Validate date range
    if (dateFrom && dateTo && dateFrom > dateTo) {

        showToast("From date cannot be after To date.");
        return;
    }


    // Get today's date
    const today = new Date();

    today.setHours(0, 0, 0, 0);


    // Filter drives
    let filteredDrives = allDrives.filter(drive => {

        const driveDate = new Date(drive.date);

        driveDate.setHours(0, 0, 0, 0);

        const isUpcoming = driveDate >= today;

        const matchesCause =
            selectedCause === "All" ||
            drive.cause === selectedCause;

        const matchesLocation =
            !location || drive.location === location;

        const matchesSkill =
            !skill || drive.skills.includes(skill);

        const matchesFrom =
            !dateFrom || drive.date >= dateFrom;

        const matchesTo =
            !dateTo || drive.date <= dateTo;


        return (
            isUpcoming &&
            matchesCause &&
            matchesLocation &&
            matchesSkill &&
            matchesFrom &&
            matchesTo
        );
    });


    // Sort by soonest date
    filteredDrives.sort((a, b) => {
        return new Date(a.date) - new Date(b.date);
    });


    displayDrives(filteredDrives);
}


// =====================================
// F3: SHOW DRIVE DETAILS
// =====================================

function showDriveDetails(driveId) {

    const drive = allDrives.find(
        item => item.id === driveId
    );

    const detailsContainer =
        document.getElementById("drive-details");


    if (!drive) {
        showToast("Drive details not found.");
        return;
    }


    const formattedDate =
        new Date(drive.date).toLocaleDateString("en-IN");


    // Create shift table rows
    const shiftRows = drive.shifts.map(shift => {

        const filled = shift.volunteers.length;

        const isFull = filled >= shift.capacity;

        return `
            <tr>

                <td>${shift.id}</td>

                <td>
                    ${shift.start} - ${shift.end}
                </td>

                <td>${shift.capacity}</td>

                <td>${filled}</td>

                <td>

                    <button
                        type="button"
                        class="btn btn-primary shift-signup-btn"
                        data-shift-id="${shift.id}"
                        ${isFull ? "disabled" : ""}
                    >
                        ${isFull ? "Full" : "Sign Up"}
                    </button>

                </td>

            </tr>
        `;
    }).join("");


    // Display drive details
    detailsContainer.innerHTML = `

        <div class="drive-details-content">

            <figure>

                <img
                    src="${drive.image}"
                    alt="${drive.title}"
                    class="drive-details-image"
                >

                <figcaption>
                    ${drive.title}
                </figcaption>

            </figure>


            <span class="drive-cause">
                ${drive.cause}
            </span>


            <h2>${drive.title}</h2>

            <p>
                <strong>Date:</strong>
                ${formattedDate}
            </p>

            <p>
                <strong>Location:</strong>
                ${drive.location}
            </p>

            <p>
                <strong>Minimum Age:</strong>
                ${drive.minAge}
            </p>


            <h3>About this Drive</h3>

            <p>${drive.description}</p>


            <h3>Required Skills</h3>

            <div class="drive-skills">

                ${drive.skills.map(skill => `
                    <span class="skill-tag">
                        ${skill}
                    </span>
                `).join("")}

            </div>


            <h3>What to Bring</h3>

            <ul>

                ${drive.bring.map(item => `
                    <li>${item}</li>
                `).join("")}

            </ul>


            <h3>Available Shifts</h3>

            <div class="table-container">

                <table>

                    <thead>

                        <tr>
                            <th>Shift</th>
                            <th>Time</th>
                            <th>Capacity</th>
                            <th>Filled</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>
                        ${shiftRows}
                    </tbody>

                </table>

            </div>

        </div>
    `;


    detailsContainer.hidden = false;


    // Handle shift sign-up buttons
    detailsContainer.querySelectorAll(
        ".shift-signup-btn"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const shiftId = button.dataset.shiftId;

            const selectedShift = drive.shifts.find(
                shift => shift.id === shiftId
            );

            if (!selectedShift) {
                return;
            }


            // Store selected drive and shift
            window.selectedDrive = drive;
            window.selectedShift = selectedShift;


            // Update sign-up summary
            const summary = document.getElementById(
                "selected-shift-summary"
            );

            if (summary) {

                summary.textContent =
                    `${drive.title} | ${selectedShift.start} - ${selectedShift.end}`;

            }


            // Navigate to sign-up section
            document.getElementById("signup").scrollIntoView({
                behavior: "smooth"
            });

        });

    });


    // Scroll to drive details
    detailsContainer.scrollIntoView({
        behavior: "smooth"
    });

}


// =====================================
// LOAD DRIVES WHEN PAGE IS READY
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    loadDrives
);
