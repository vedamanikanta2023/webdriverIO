import { expect } from '@wdio/globals';
import patientHomePage from '../pageobjects/patient-home.page.js';
import appointmentPage from '../pageobjects/appointment.page.js';
import timeSlotPickerPage from '../pageobjects/time-slot-picker.page.js';
import bookingConfirmationPage from '../pageobjects/booking-confirmation.page.js';
import { takeScreenshot } from '../utils/screenshot.js';

describe('Patient App - Doctor Appointment Booking', () => {
    // it('should select Pay at Hospital without initiating online payment', async () => {
    //     await patientHomePage.ensureOnHomeScreen();
    //     await patientHomePage.openDoctorAppointment();
    //     await appointmentPage.waitForLoaded();

    //     await appointmentPage.selectPayAtHospital();

    //     expect(await appointmentPage.isPayAtHospitalSelected()).toBe(true);
    //     expect(await appointmentPage.isPayOnlineSelected()).toBe(false);
    // });

    it('should verify doctor details, select an available slot and confirm booking', async () => {
        await patientHomePage.ensureOnHomeScreen();
        await takeScreenshot("Home-Screen");
        await expect(patientHomePage.nearbyDoctorsHeading).toBeDisplayed();
        await expect(patientHomePage.doctorName).toBeDisplayed();
        await expect(patientHomePage.doctorSpecialization).toBeDisplayed();

        await patientHomePage.openDoctorAppointment();
        await appointmentPage.waitForLoaded();
        await expect(appointmentPage.hospitalName).toBeDisplayed();

        await appointmentPage.openTimeSlotPicker();
        await expect(timeSlotPickerPage.heading).toBeDisplayed();
        
        await appointmentPage.verifySelectedDate();

        const selectedTime = await timeSlotPickerPage.selectFirstAvailableSlot();
        await timeSlotPickerPage.confirmSelectedTimeSlot(selectedTime);
        await expect(timeSlotPickerPage.selectedSlot).toBeDisplayed();

        const selectedSlotDescription =
            await timeSlotPickerPage.selectedSlot.getAttribute('content-desc');

        if (!selectedSlotDescription) {
            throw new Error('The selected time slot has no accessible description.');
        }

        const actualSelectedTime = selectedSlotDescription
            .replace(', Selected for consultation', '')
            .trim();

        expect(actualSelectedTime).toBe(selectedTime);

        await appointmentPage.selectPayAtHospital();
        await appointmentPage.confirmBooking();

        await bookingConfirmationPage.waitForLoaded();
        await expect(bookingConfirmationPage.heading).toBeDisplayed();
        await expect(bookingConfirmationPage.doctorName).toBeDisplayed();
        await expect(bookingConfirmationPage.doctorSpecialization).toBeDisplayed();
        await expect(bookingConfirmationPage.hospitalName).toBeDisplayed();
        await expect(bookingConfirmationPage.hospitalLocation).toBeDisplayed();
        await expect(bookingConfirmationPage.consultationFee).toBeDisplayed();
        await expect(bookingConfirmationPage.paymentStatus).toBeDisplayed();
        await takeScreenshot("Slot confirmed");
    });
});
