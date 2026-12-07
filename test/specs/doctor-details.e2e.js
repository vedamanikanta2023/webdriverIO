import { expect } from '@wdio/globals';
import patientHomePage from '../pageobjects/patient-home.page.js';
import appointmentPage from '../pageobjects/appointment.page.js';

describe('Vorqard Patient App - Doctor Details', () => {
    it('should display correct details for Dr. Raju', async () => {
        await patientHomePage.ensureOnHomeScreen();
        await expect(patientHomePage.nearbyDoctorsHeading).toBeDisplayed();
        await expect(patientHomePage.doctorName).toBeDisplayed();
        await expect(patientHomePage.doctorSpecialization).toBeDisplayed();

        await patientHomePage.openDoctorAppointment();
        await appointmentPage.waitForLoaded();

        const appointmentDetails = [
            appointmentPage.doctorName,
            appointmentPage.doctorSpecialization,
            appointmentPage.hospitalName,
            appointmentPage.consultationModeLabel,
            appointmentPage.inPersonOption,
            appointmentPage.inPersonConsultationLabel,
            appointmentPage.dateAndTimeLabel,
            appointmentPage.consultationFeeLabel,
            appointmentPage.consultationFee
        ];

        for (const detail of appointmentDetails) {
            await expect(detail).toBeDisplayed();
        }
    });
});
