class AppointmentPage {
  get formattedDate() {
    return new Date().toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  get selectedDate() {
    return $(
      `android=new UiSelector().className("android.widget.TextView").text("${this.formattedDate}")`,
    );
  }

  async verifySelectedDate() {
    await this.selectedDate.waitForDisplayed({ timeout: 10000 });

    const actualDate = await this.selectedDate.getText();

    console.log("Selected Date:", actualDate);
  }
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
    return $("~Select Time Slot, Tap to choose a slot");
  }

  get payAtHospitalOption() {
    return $("~Pay at Hospital, Pay at reception upon arrival.");
  }

  get payOnlineOption() {
    return $("~Pay Online, UPI (GPay / PhonePe / Paytm)");
  }

  get payAtHospitalRadio() {
    return $(
      '//android.view.ViewGroup[@content-desc="Pay at Hospital, Pay at reception upon arrival."]/android.view.ViewGroup[1]',
    );
  }

  get payOnlineSelectedIndicator() {
    return $(
      '//android.view.ViewGroup[@content-desc="Pay Online, UPI (GPay / PhonePe / Paytm)"]/android.view.ViewGroup[1]/android.view.ViewGroup',
    );
  }

  get payAtHospitalSelectedIndicator() {
    return $(
      '//android.view.ViewGroup[@content-desc="Pay at Hospital, Pay at reception upon arrival."]/android.view.ViewGroup[1]/android.view.ViewGroup',
    );
  }

  get confirmBookingButton() {
    return $(
      '//android.view.ViewGroup[@content-desc="Confirm Booking" or @content-desc="Pay & Confirm"]',
    );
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
    if (await this.isPayAtHospitalSelected()) {
      return;
    }

    if (!(await this.payAtHospitalRadio.isExisting())) {
      throw new Error("Pay at Hospital radio control was not found.");
    }

    await this.payAtHospitalRadio.click();
    await browser.waitUntil(() => this.isPayAtHospitalSelected(), {
      timeout: 5000,
      timeoutMsg: "Pay at Hospital was not selected.",
    });
    await browser.waitUntil(async () => !(await this.isPayOnlineSelected()), {
      timeout: 5000,
      timeoutMsg: "Pay Online is still selected; refusing to continue.",
    });
  }

  async isPayAtHospitalSelected() {
    return this.payAtHospitalSelectedIndicator.isExisting();
  }

  async isPayOnlineSelected() {
    return this.payOnlineSelectedIndicator.isExisting();
  }

  async confirmBooking() {
    if (
      !(await this.isPayAtHospitalSelected()) ||
      (await this.isPayOnlineSelected())
    ) {
      throw new Error(
        "Refusing to confirm booking unless Pay at Hospital is selected.",
      );
    }

    await this.confirmBookingButton.waitForDisplayed({ timeout: 10000 });
    await browser.waitUntil(
      async () =>
        (await this.confirmBookingButton.isEnabled()) &&
        (await this.confirmBookingButton.getAttribute("clickable")) === "true",
      {
        timeout: 10000,
        timeoutMsg: "Booking confirmation button did not become clickable.",
      },
    );
    await this.confirmBookingButton.click();
  }

  // Open date selection
  get dateGroup() {
    return $("~YOUR_DATE_GROUP_ACCESSIBILITY_ID");
  }

  // Calendar date cards
  get calendarDateCards() {
    return $$(
      "//android.widget.ScrollView//android.view.ViewGroup[@content-desc]",
    );
  }

  // Confirm date button
  get confirmDateButton() {
    return $(
      '//android.view.ViewGroup[starts-with(@content-desc, "Confirm Date")]',
    );
  }

  async openDateSelection() {
    await this.dateGroup.waitForDisplayed({ timeout: 10000 });
    await this.dateGroup.click();
  }

  async selectFirstAvailableDate() {
    for (let dayOffset = 1; dayOffset <= 7; dayOffset++) {
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + dayOffset);

      const day = targetDate.toLocaleDateString("en-GB", {
        weekday: "short",
      });

      const dateNumber = targetDate.getDate();

      const month = targetDate.toLocaleDateString("en-GB", {
        month: "short",
      });

      const dateDescription = `${day}, ${dateNumber}, ${month}`;

      const dateElement = await $(
        `//android.view.ViewGroup[contains(@content-desc, "${dateDescription}")]`,
      );

      const exists = await dateElement.isExisting();

      if (!exists) {
        console.log(`${dateDescription}: Not found`);
        continue;
      }

      const description = await dateElement.getAttribute("content-desc");
      const enabled = await dateElement.isEnabled();

      console.log(`Checking ${description}`);

      if (enabled && description.includes("Available")) {
        await dateElement.click();

        console.log(`Selected available date: ${description}`);

        return description;
      }

      console.log(`Skipping unavailable date: ${description}`);
    }

    throw new Error("No available appointment dates found in the next 7 days.");
  }

  async confirmSelectedDate() {
    await this.confirmDateButton.waitForDisplayed({ timeout: 10000 });
    await this.confirmDateButton.click();
  }
}

export default new AppointmentPage();
