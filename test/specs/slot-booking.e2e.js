
import { expect } from "@wdio/globals";

describe("Patient App - Doctor Appointment Booking", () => {

    it("should verify doctor details, select an available slot and confirm booking", async () => {

        // --------------------------------------------------
        // STEP 1: Verify Nearby Doctors Section
        // --------------------------------------------------

        const nearbyDoctors = await $(
            'android=new UiSelector().text("Nearby Doctors")'
        );

        await nearbyDoctors.waitForDisplayed({ timeout: 15000 });
        await expect(nearbyDoctors).toBeDisplayed();

        console.log("Verified: Nearby Doctors section");


        // --------------------------------------------------
        // STEP 2: Verify First Doctor and Select Appointment
        // --------------------------------------------------

        const firstDoctor = await $(
            'android=new UiSelector().text("Dr. Raju")'
        );

        await firstDoctor.waitForDisplayed({ timeout: 10000 });
        await expect(firstDoctor).toBeDisplayed();

        const specialization = await $$(
            'android=new UiSelector().text("Cardiology")'
        );

        expect(specialization.length).toBeGreaterThan(0);

        console.log("Verified: Dr. Raju");
        console.log("Verified: Cardiology");

        // Locate all Book Appointment buttons
        const appointmentButtons = await $$("~Book\nAppointment");

        if (appointmentButtons.length === 0) {
            throw new Error("No Book Appointment buttons found.");
        }

        // Click the first appointment button
        const firstAppointmentButton = appointmentButtons[0];

        await firstAppointmentButton.waitForDisplayed({
            timeout: 10000
        });

        if (!(await firstAppointmentButton.isEnabled())) {
            throw new Error("First doctor's appointment button is disabled.");
        }

        await firstAppointmentButton.click();

        console.log("Clicked Book Appointment for the first doctor.");


        // --------------------------------------------------
        // STEP 3: Verify Appointment Page
        // --------------------------------------------------

        const pageHeading = await $(
            'android=new UiSelector().text("Book Appointment")'
        );

        await pageHeading.waitForDisplayed({ timeout: 15000 });
        await expect(pageHeading).toBeDisplayed();

        // Raju Hospital appears more than once
        const hospitalNames = await $$(
            'android=new UiSelector().text("Raju Hospital")'
        );

        if (hospitalNames.length === 0) {
            throw new Error("Raju Hospital was not found.");
        }

        let hospitalDisplayed = false;

        for (const hospital of hospitalNames) {
            if (await hospital.isDisplayed()) {
                hospitalDisplayed = true;
                break;
            }
        }

        expect(hospitalDisplayed).toBe(true);

        console.log("Verified: Book Appointment page");
        console.log("Verified: Raju Hospital");


        // --------------------------------------------------
        // STEP 4: Open Available Time Slots
        // --------------------------------------------------

        const timeSlotButton = await $(
            "~Select Time Slot, Tap to choose a slot"
        );

        await timeSlotButton.waitForDisplayed({ timeout: 10000 });
        await timeSlotButton.click();

        console.log("Opened Available Time Slots.");

        const slotsHeading = await $(
            'android=new UiSelector().text("Available Time Slots")'
        );

        await slotsHeading.waitForDisplayed({ timeout: 10000 });
        await expect(slotsHeading).toBeDisplayed();


        // --------------------------------------------------
        // STEP 5: Find and Select First Available Slot
        // --------------------------------------------------

        const timeSlots = await $$(
            "//android.widget.ScrollView//android.view.ViewGroup[@content-desc]"
        );

        let selectedTime = null;

        for (const slot of timeSlots) {

            const slotName = await slot.getAttribute("content-desc");
            const isEnabled = await slot.isEnabled();
            const isClickable = await slot.getAttribute("clickable");

            console.log(
                `Checking: ${slotName} | Enabled: ${isEnabled} | Clickable: ${isClickable}`
            );

            if (
                slotName &&
                isEnabled &&
                isClickable === "true" &&
                !slotName.includes("Selected for consultation")
            ) {

                selectedTime = slotName;

                console.log(
                    `Selecting first available slot: ${selectedTime}`
                );

                await slot.click();
                break;
            }
        }

        if (!selectedTime) {
            throw new Error("No available time slots found.");
        }


        // --------------------------------------------------
        // STEP 6: Confirm Selected Time Slot
        // --------------------------------------------------

        const confirmTimeSlotButton = await $(
            `~Confirm Time (${selectedTime})`
        );

        await confirmTimeSlotButton.waitForDisplayed({
            timeout: 10000
        });

        const confirmEnabled =
            await confirmTimeSlotButton.isEnabled();

        const confirmClickable =
            await confirmTimeSlotButton.getAttribute("clickable");

        if (confirmEnabled && confirmClickable === "true") {

            await confirmTimeSlotButton.click();

            console.log(`Confirmed time slot: ${selectedTime}`);

        } else {

            throw new Error(
                `Confirm Time button is not clickable or enabled for ${selectedTime}`
            );
        }


        // --------------------------------------------------
        // STEP 7: Verify Selected Time
        // --------------------------------------------------

        const selectedSlotElement = await $(
            '//android.view.ViewGroup[contains(@content-desc, "Selected for consultation")]'
        );

        await selectedSlotElement.waitForDisplayed({
            timeout: 10000
        });

        const selectedSlotDescription =
            await selectedSlotElement.getAttribute("content-desc");

        const actualSelectedTime = selectedSlotDescription
            .replace(", Selected for consultation", "")
            .trim();

        expect(actualSelectedTime).toBe(selectedTime);

        console.log(
            `Verified selected time: ${actualSelectedTime}`
        );


        // --------------------------------------------------
        // STEP 8: Select Pay at Hospital and Confirm Booking
        // --------------------------------------------------

        const payAtHospital = await $(
            "~Pay at Hospital, Pay at reception upon arrival."
        );

        await payAtHospital.waitForDisplayed({
            timeout: 15000
        });

        // Wait until payment option is enabled and clickable
        await browser.waitUntil(
            async () => {

                const enabled = await payAtHospital.isEnabled();

                const clickable =
                    await payAtHospital.getAttribute("clickable");

                return enabled && clickable === "true";

            },
            {
                timeout: 15000,
                timeoutMsg: "Pay at Hospital option did not become clickable."
            }
        );

        console.log(
            "Pay at Hospital is displayed, enabled and clickable."
        );

        if (await payAtHospital.isEnabled()) {

            // Select Pay at Hospital
            await payAtHospital.click();

            console.log("Selected Pay at Hospital.");

            // Wait for Confirm Booking button
            const confirmBookingButton = await $("~Confirm Booking");

            await confirmBookingButton.waitForDisplayed({
                timeout: 10000
            });

            const bookingEnabled =
                await confirmBookingButton.isEnabled();

            const bookingClickable =
                await confirmBookingButton.getAttribute("clickable");

            if (bookingEnabled && bookingClickable === "true") {

                await confirmBookingButton.click();

                console.log("Confirm Booking button clicked.");

            } else {

                throw new Error(
                    "Confirm Booking button is not clickable or enabled."
                );
            }

        } else {

            throw new Error(
                "Pay at Hospital option is disabled."
            );

        }


        // --------------------------------------------------
        // STEP 9: Verify Booking Confirmation
        // --------------------------------------------------

        const bookingHeading = await $(
            'android=new UiSelector().text("Booking Confirmation")'
        );

        await bookingHeading.waitForDisplayed({
            timeout: 15000
        });

        await expect(bookingHeading).toBeDisplayed();

        console.log("Verified: Booking Confirmation screen");


        // Verify Doctor
        const doctorName = await $(
            'android=new UiSelector().text("Dr. Raju")'
        );

        await expect(doctorName).toBeDisplayed();

        console.log("Verified: Dr. Raju");


        // Verify Specialization
        const doctorSpecialization = await $(
            'android=new UiSelector().text("Cardiology")'
        );

        await expect(doctorSpecialization).toBeDisplayed();

        console.log("Verified: Cardiology");


        // Verify Hospital
        const confirmationHospital = await $(
            'android=new UiSelector().text("Raju Hospital")'
        );

        await expect(confirmationHospital).toBeDisplayed();

        console.log("Verified: Raju Hospital");


        // Verify Location
        const hospitalLocation = await $(
            'android=new UiSelector().text("Hyderabad")'
        );

        await expect(hospitalLocation).toBeDisplayed();

        console.log("Verified: Hyderabad");


        // Verify Consultation Fee
        const consultationFee = await $(
            'android=new UiSelector().text("₹1.00")'
        );

        await expect(consultationFee).toBeDisplayed();

        console.log("Verified: Consultation Fee ₹1.00");


        // Verify Payment Status
        const paymentStatus = await $(
            'android=new UiSelector().text("Pay at Counter")'
        );

        await expect(paymentStatus).toBeDisplayed();

        console.log("Verified: Pay at Counter");


        console.log(
            "Booking confirmation verification completed successfully."
        );

    });

});
