
/* HelpingHands - Mock API */

// Simulates a small server delay and one-time server errors.
async function mockRequest(action) {
    await new Promise(resolve => setTimeout(resolve, 500));

    const errorCheckbox = document.getElementById("simulate-error");

    if (errorCheckbox && errorCheckbox.checked) {
        errorCheckbox.checked = false;
        throw new Error("Server unavailable. Please try again.");
    }

    return action();
}

// F1: Get all volunteer drives.
async function getDrives() {
    return mockRequest(() => drives);
}

// F4: Register a volunteer for a selected shift.
async function signUp(shiftId, data) {
    return mockRequest(() => {
        let selectedShift = null;

        for (const drive of drives) {
            const shift = drive.shifts.find(item => item.id === shiftId);

            if (shift) {
                selectedShift = shift;
                break;
            }
        }

        if (!selectedShift) {
            throw new Error("Selected shift was not found.");
        }

        if (selectedShift.volunteers.length >= selectedShift.capacity) {
            throw new Error("Sorry, this shift is already full.");
        }

        const signUpId = "HH" + Date.now();

        selectedShift.volunteers.push({
            ...data,
            signUpId: signUpId
        });

        return {
            success: true,
            signUpId: signUpId
        };
    });
}
