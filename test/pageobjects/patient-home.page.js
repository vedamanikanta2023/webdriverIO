class PatientHomePage {
    get nearbyDoctorsHeading() {
        return $('android=new UiSelector().text("Nearby Doctors")');
    }

    get doctorName() {
        return $('android=new UiSelector().text("Dr. Raju")');
    }

    get doctorSpecialization() {
        return $('android=new UiSelector().text("Cardiology")');
    }

    get doctorCard() {
        return $('android=new UiSelector().descriptionContains("Dr. Raju, Cardiology")');
    }

    get bookAppointmentButton() {
        return this.doctorCard.$('~Book\nAppointment');
    }

    async ensureOnHomeScreen() {
        const previousScreenHeadings = [
            $('android=new UiSelector().text("Book Appointment")'),
            $('android=new UiSelector().text("Available Time Slots")'),
            $('android=new UiSelector().text("Booking Confirmation")')
        ];

        for (let attempt = 0; attempt < 3; attempt += 1) {
            if (await this.nearbyDoctorsHeading.isDisplayed()) {
                return;
            }

            let isKnownPatientScreen = false;
            for (const heading of previousScreenHeadings) {
                if (await heading.isDisplayed()) {
                    isKnownPatientScreen = true;
                    break;
                }
            }

            if (!isKnownPatientScreen) {
                await this.nearbyDoctorsHeading.waitForDisplayed({ timeout: 15000 });
                return;
            }

            await browser.execute('mobile: pressKey', { keycode: 4 });
        }

        await this.nearbyDoctorsHeading.waitForDisplayed({ timeout: 15000 });
    }

    async openDoctorAppointment() {
        await this.bookAppointmentButton.waitForDisplayed({ timeout: 10000 });
        await this.bookAppointmentButton.click();
    }
}

export default new PatientHomePage();
