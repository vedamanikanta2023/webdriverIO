class BookingConfirmationPage {
    get heading() {
        return $('android=new UiSelector().text("Booking Confirmation")');
    }

    get doctorName() {
        return $('android=new UiSelector().text("Dr. Raju")');
    }

    get doctorSpecialization() {
        return $('android=new UiSelector().text("Cardiology")');
    }

    get hospitalName() {
        return $('android=new UiSelector().text("Raju Hospital")');
    }

    get hospitalLocation() {
        return $('android=new UiSelector().text("Hyderabad")');
    }

    get consultationFee() {
        return $('android=new UiSelector().text("₹1.00")');
    }

    get paymentStatus() {
        return $('android=new UiSelector().text("Pay at Counter")');
    }

    async waitForLoaded() {
        await this.heading.waitForDisplayed({ timeout: 15000 });
    }
}

export default new BookingConfirmationPage();
