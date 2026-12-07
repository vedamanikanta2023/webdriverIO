class AppointmentPage {
    get heading() {
        return $('android=new UiSelector().text("Book Appointment")');
    }

    get doctorName() {
        return $('android=new UiSelector().text("Dr. Raju")');
    }

    get doctorSpecialization() {
        return $('android=new UiSelector().text("Cardiology")');
    }

    get hospitalName() {
        return $$('android=new UiSelector().text("Raju Hospital")')[0];
    }

    get consultationModeLabel() {
        return $('android=new UiSelector().text("Consultation Mode")');
    }

    get inPersonOption() {
        return $('android=new UiSelector().text("In-Person")');
    }

    get inPersonConsultationLabel() {
        return $('android=new UiSelector().text("In-Person Consultation")');
    }

    get dateAndTimeLabel() {
        return $('android=new UiSelector().text("Select Date & Time")');
    }

    get consultationFeeLabel() {
        return $('android=new UiSelector().text("Consultation Fee")');
    }

    get consultationFee() {
        return $$('android=new UiSelector().text("₹1")')[0];
    }

    get timeSlotButton() {
        return $('~Select Time Slot, Tap to choose a slot');
    }

    get payAtHospitalOption() {
        return $('~Pay at Hospital, Pay at reception upon arrival.');
    }

    get confirmBookingButton() {
        return $('//android.view.ViewGroup[@content-desc="Confirm Booking"]');
    }

    async waitForLoaded() {
        await this.heading.waitForDisplayed({ timeout: 15000 });
    }

    async openTimeSlotPicker() {
        await this.timeSlotButton.waitForDisplayed({ timeout: 10000 });
        await this.timeSlotButton.click();
    }

    async selectPayAtHospital() {
        await this.payAtHospitalOption.waitForDisplayed({ timeout: 15000 });
        await browser.waitUntil(
            async () =>
                (await this.payAtHospitalOption.isEnabled()) &&
                (await this.payAtHospitalOption.getAttribute('clickable')) === 'true',
            {
                timeout: 15000,
                timeoutMsg: 'Pay at Hospital option did not become clickable.'
            }
        );
        await this.payAtHospitalOption.click();
    }

    async confirmBooking() {
        await this.confirmBookingButton.waitForDisplayed({ timeout: 10000 });
        await browser.waitUntil(
            async () =>
                (await this.confirmBookingButton.isEnabled()) &&
                (await this.confirmBookingButton.getAttribute('clickable')) === 'true',
            {
                timeout: 10000,
                timeoutMsg: 'Booking confirmation button did not become clickable.'
            }
        );
        await this.confirmBookingButton.click();
    }
}

export default new AppointmentPage();
