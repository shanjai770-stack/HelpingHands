
/* =========================================
   HELPINGHANDS - VOLUNTEER MANAGEMENT
   F4: Volunteer Registration
   F5: My Sign-ups, Hours and Certificate
========================================= */

let withdrawnRegistrations = [];
let currentLookupEmail = "";


// =========================================
// COMMON FUNCTIONS
// =========================================

// Calculate volunteer age
function calculateAge(dateOfBirth) {
    const birthDate = new Date(dateOfBirth + "T00:00:00");
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    if (
        today.getMonth() < birthDate.getMonth() ||
        (
            today.getMonth() === birthDate.getMonth() &&
            today.getDate() < birthDate.getDate()
        )
    ) {
        age--;
    }

    return age;
}


// Convert date and time into a Date object
function getShiftDateTime(date, time) {
    const match = time.trim().match(
        /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i
    );

    if (!match) {
        return null;
    }

    let hours = Number(match[1]);
    const minutes = Number(match[2]);
    const period = match[3]?.toUpperCase();

    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    const result = new Date(date + "T00:00:00");
    result.setHours(hours, minutes, 0, 0);

    return result;
}


// Calculate shift duration
function getShiftDuration(shift) {
    const start = getShiftDateTime("2027-01-01", shift.start);
    const end = getShiftDateTime("2027-01-01", shift.end);

    if (!start || !end) return 0;

    let duration = (end - start) / 3600000;

    if (duration < 0) duration += 24;

    return duration;
}


// Find a registration in the drive data
function findRegistration(signUpId) {
    for (const drive of allDrives) {
        for (const shift of drive.shifts) {
            const volunteer = shift.volunteers.find(
                item => item.signUpId === signUpId
            );

            if (volunteer) {
                return { drive, shift, volunteer };
            }
        }
    }

    return null;
}


// Get all registrations belonging to an email
function getRegistrations(email) {
    const normalizedEmail = email.trim().toLowerCase();
    const results = [];

    for (const drive of allDrives) {
        for (const shift of drive.shifts) {
            shift.volunteers.forEach(volunteer => {
                if (
                    volunteer.email?.toLowerCase() === normalizedEmail
                ) {
                    results.push({
                        drive,
                        shift,
                        volunteer,
                        status: "Registered"
                    });
                }
            });
        }
    }

    withdrawnRegistrations.forEach(record => {
        if (
            record.volunteer.email?.toLowerCase() === normalizedEmail
        ) {
            results.push({
                ...record,
                status: "Withdrawn"
            });
        }
    });

    return results;
}


// =========================================
// F4: VOLUNTEER REGISTRATION
// =========================================

async function handleVolunteerSignup(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const button = document.getElementById("signup-button");
    const result = document.getElementById("signup-result");

    try {
        if (!window.selectedDrive || !window.selectedShift) {
            showToast("Please select a drive and shift first.");
            return;
        }

        const drive = window.selectedDrive;
        const shift = window.selectedShift;

        // Read registration form fields
        const name = document.getElementById("volunteer-name").value.trim();
        const email = document.getElementById("volunteer-email").value.trim();
        const phone = document.getElementById("volunteer-phone").value.trim();
        const dob = document.getElementById("volunteer-dob").value;
        const organisation = document.getElementById("organisation").value.trim();
        const tshirtSize = document.getElementById("tshirt-size").value;
        const emergencyPhone = document.getElementById("emergency-phone").value.trim();

        const skills = [
            ...form.querySelectorAll('input[name="skills"]:checked')
        ].map(input => input.value);

        // Validate required information
        if (
            !name || !email || !phone || !dob ||
            !organisation || !tshirtSize || !emergencyPhone
        ) {
            showToast("Please complete all required fields.");
            return;
        }

        if (skills.length === 0) {
            showToast("Please select at least one skill.");
            return;
        }

        // Validate date of birth
        const birthDate = new Date(dob + "T00:00:00");

        if (Number.isNaN(birthDate.getTime()) || birthDate > new Date()) {
            showToast("Please enter a valid date of birth.");
            return;
        }

        // Validate minimum age
        const age = calculateAge(dob);

        if (age < drive.minAge) {
            showToast(
                `You must be at least ${drive.minAge} years old.`
            );
            return;
        }

        // Check shift capacity
        if (shift.volunteers.length >= shift.capacity) {
            showToast("This shift is already full.");
            return;
        }

        // Check overlapping registrations
        for (const existingDrive of allDrives) {
            for (const existingShift of existingDrive.shifts) {

                if (
                    existingDrive.date !== drive.date ||
                    existingShift.id === shift.id
                ) {
                    continue;
                }

                const alreadyRegistered =
                    existingShift.volunteers.some(volunteer =>
                        volunteer.email?.toLowerCase() === email.toLowerCase()
                    );

                if (!alreadyRegistered) continue;

                const start1 = getShiftDateTime(drive.date, shift.start);
                const end1 = getShiftDateTime(drive.date, shift.end);
                const start2 = getShiftDateTime(
                    existingDrive.date,
                    existingShift.start
                );
                const end2 = getShiftDateTime(
                    existingDrive.date,
                    existingShift.end
                );

                if (
                    start1 && end1 && start2 && end2 &&
                    start1 < end2 && start2 < end1
                ) {
                    showToast(
                        `Your registration overlaps with ${existingDrive.title}.`
                    );
                    return;
                }
            }
        }

        const volunteerData = {
            name,
            email,
            phone,
            dob,
            organisation,
            skills,
            tshirtSize,
            emergencyPhone,
            hoursLogged: 0
        };

        // Loading state
        button.disabled = true;
        button.textContent = "Registering...";

        // Call mock API
        const response = await signUp(shift.id, volunteerData);

        result.hidden = false;
        result.textContent =
            `Registration successful! Your Sign-up ID is ${response.signUpId}.`;

        // Reset form
        form.reset();

        // Refresh displayed information
        applyDriveFilters();
        showDriveDetails(drive.id);

        // Update selected shift summary
        updateSelectedShiftSummary(drive, shift);

        showToast("Registration successful!");

    } catch (error) {
        console.error("Registration error:", error);

        showToast(
            error.message || "Registration failed. Please try again."
        );

    } finally {
        button.disabled = false;
        button.textContent = "Sign Up";
    }
}


// Update selected drive and shift summary
function updateSelectedShiftSummary(drive, shift) {
    document.getElementById("selected-drive").textContent =
        "Drive: " + drive.title;

    document.getElementById("selected-shift").textContent =
        `Shift: ${shift.start} - ${shift.end}`;
}


// =========================================
// F5: LOOK UP VOLUNTEER REGISTRATIONS
// =========================================

function handleLookup(event) {
    event.preventDefault();

    const email = document.getElementById("lookup-email").value.trim();

    if (!email) {
        showToast("Please enter your email address.");
        return;
    }

    currentLookupEmail = email;

    displayRegistrations(email);
}


// Display registration table
function displayRegistrations(email) {
    const tableBody = document.getElementById("signup-table-body");

    tableBody.innerHTML = "";

    const registrations = getRegistrations(email);

    if (registrations.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    No registrations found for this email.
                </td>
            </tr>
        `;

        updateTotalHours([]);
        setupHoursForm([]);
        return;
    }

    registrations.forEach(record => {
        const { drive, shift, volunteer, status } = record;

        const row = document.createElement("tr");

        const withdrawButton =
            status === "Registered"
                ? `<button type="button"
                    class="withdraw-btn"
                    data-id="${volunteer.signUpId}">
                    Withdraw
                   </button>`
                : "—";

        row.innerHTML = `
            <td>${volunteer.signUpId}</td>
            <td>${drive.title}</td>
            <td>${new Date(drive.date).toLocaleDateString("en-IN")}</td>
            <td>${shift.start} - ${shift.end}</td>
            <td>${status}</td>
            <td>${volunteer.hoursLogged || 0}</td>
            <td>${withdrawButton}</td>
        `;

        tableBody.appendChild(row);
    });

    // Withdraw button events
    tableBody.querySelectorAll(".withdraw-btn").forEach(button => {
        button.addEventListener("click", () => {
            withdrawRegistration(button.dataset.id);
        });
    });

    updateTotalHours(registrations);
    setupHoursForm(registrations);
}


// =========================================
// F5: WITHDRAW REGISTRATION
// =========================================

function withdrawRegistration(signUpId) {
    const registration = findRegistration(signUpId);

    if (!registration) {
        showToast("Registration not found.");
        return;
    }

    const { drive, shift, volunteer } = registration;

    const shiftDateTime = getShiftDateTime(
        drive.date,
        shift.start
    );

    if (!shiftDateTime) {
        showToast("Unable to determine shift time.");
        return;
    }

    const hoursRemaining =
        (shiftDateTime.getTime() - Date.now()) / 3600000;

    if (hoursRemaining < 24) {
        showToast(
            "Withdrawals are allowed only until 24 hours before the shift."
        );
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to withdraw from this drive?"
    );

    if (!confirmed) return;

    // Preserve registration history
    withdrawnRegistrations.push({
        drive,
        shift,
        volunteer
    });

    // Remove volunteer to free the seat
    shift.volunteers = shift.volunteers.filter(
        item => item.signUpId !== signUpId
    );

    displayRegistrations(currentLookupEmail);
    applyDriveFilters();
    showDriveDetails(drive.id);

    showToast("Registration withdrawn. The seat is now available.");
}


// =========================================
// F5: SERVICE HOURS
// =========================================

function setupHoursForm(registrations) {
    const container = document.getElementById(
        "hours-form-container"
    );

    const eligible = registrations.filter(record => {
        if (record.status !== "Registered") return false;

        const shiftStart = getShiftDateTime(
            record.drive.date,
            record.shift.start
        );

        return shiftStart && shiftStart < new Date();
    });

    if (eligible.length === 0) {
        container.innerHTML =
            "<p>No completed shifts available for hour logging.</p>";
        return;
    }

    container.innerHTML = `
        <form id="hours-form">

            <div class="form-group">

                <label for="hours-registration">
                    Select Completed Drive
                </label>

                <select id="hours-registration" required>
                    ${eligible.map(record => `
                        <option value="${record.volunteer.signUpId}">
                            ${record.drive.title}
                            (${record.shift.start} - ${record.shift.end})
                        </option>
                    `).join("")}
                </select>

            </div>

            <div class="form-group">

                <label for="hours-value">
                    Hours Completed
                </label>

                <input
                    type="number"
                    id="hours-value"
                    min="0.5"
                    step="0.5"
                    required
                >

            </div>

            <button type="submit">
                Log Hours
            </button>

        </form>
    `;

    const form = document.getElementById("hours-form");

    const select = document.getElementById("hours-registration");
    const input = document.getElementById("hours-value");

    function updateMaximum() {
        const record = eligible.find(
            item => item.volunteer.signUpId === select.value
        );

        if (record) {
            input.max = getShiftDuration(record.shift);
        }
    }

    select.addEventListener("change", updateMaximum);

    updateMaximum();

    form.addEventListener("submit", event => {
        event.preventDefault();

        logServiceHours(eligible);
    });
}


// Log completed service hours
function logServiceHours(eligible) {
    const signUpId =
        document.getElementById("hours-registration").value;

    const hours =
        Number(document.getElementById("hours-value").value);

    const record = eligible.find(
        item => item.volunteer.signUpId === signUpId
    );

    if (!record) {
        showToast("Registration not found.");
        return;
    }

    const maximumHours = getShiftDuration(record.shift);

    if (
        !Number.isFinite(hours) ||
        hours <= 0 ||
        hours % 0.5 !== 0 ||
        hours > maximumHours
    ) {
        showToast(
            `Enter hours in 0.5 increments, up to ${maximumHours} hours.`
        );
        return;
    }

    record.volunteer.hoursLogged =
        (record.volunteer.hoursLogged || 0) + hours;

    displayRegistrations(currentLookupEmail);

    showToast("Service hours recorded successfully!");
}


// Update total hours
function updateTotalHours(registrations) {
    const total = registrations.reduce((sum, record) => {
        return sum + (record.volunteer.hoursLogged || 0);
    }, 0);

    document.getElementById("total-hours").innerHTML = `
        <h3>Total Service Hours: ${total}</h3>
    `;
}


// =========================================
// F5: PARTICIPATION CERTIFICATE
// =========================================

function showCertificate() {
    if (!currentLookupEmail) {
        showToast("Please look up your registrations first.");
        return;
    }

    const registrations = getRegistrations(currentLookupEmail);

    if (registrations.length === 0) {
        showToast("No volunteer registrations found.");
        return;
    }

    const volunteer = registrations[0].volunteer;

    const completedDrives = registrations.filter(record =>
        (record.volunteer.hoursLogged || 0) > 0
    );

    const totalHours = completedDrives.reduce(
        (sum, record) =>
            sum + (record.volunteer.hoursLogged || 0),
        0
    );

    const certificate = document.getElementById("certificate-view");

    certificate.innerHTML = `
        <div class="certificate-content">

            <h2>Certificate of Participation</h2>

            <p>This certificate is presented to</p>

            <h1>${volunteer.name}</h1>

            <p>
                In recognition of participation in
                HelpingHands volunteer activities.
            </p>

            <h3>Completed Volunteer Drives</h3>

            <ul>
                ${completedDrives.map(record => `
                    <li>
                        ${record.drive.title} -
                        ${record.volunteer.hoursLogged} hours
                    </li>
                `).join("")}
            </ul>

            <h3>Total Service Hours: ${totalHours}</h3>

            <button
                type="button"
                id="print-certificate">
                Print Certificate
            </button>

        </div>
    `;

    certificate.hidden = false;

    document.getElementById("print-certificate")
        .addEventListener("click", () => {
            window.print();
        });

    certificate.scrollIntoView({
        behavior: "smooth"
    });
}


// =========================================
// INITIALIZE VOLUNTEER FEATURES
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // F4: Registration form
    const signupForm = document.getElementById("signup-form");

    if (signupForm) {
        signupForm.addEventListener(
            "submit",
            handleVolunteerSignup
        );
    }

    // F5: Email lookup
    const lookupForm = document.getElementById("lookup-form");

    if (lookupForm) {
        lookupForm.addEventListener(
            "submit",
            handleLookup
        );
    }

    // F5: Certificate
    const certificateButton =
        document.getElementById("certificate-button");

    if (certificateButton) {
        certificateButton.addEventListener(
            "click",
            showCertificate
        );
    }

});
