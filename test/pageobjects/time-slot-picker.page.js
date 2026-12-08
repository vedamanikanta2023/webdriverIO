class TimeSlotPickerPage {
    get heading() {
        return $('android=new UiSelector().text("Available Time Slots")');
    }

    get slots() {
        return $$('android=new UiSelector().className("android.view.ViewGroup").descriptionContains(" - ")');
    }

    get selectedSlot() {
        return $('android=new UiSelector().descriptionContains("Selected for consultation")');
    }

    async selectFirstAvailableSlot() {
        const slots = await this.slots;
        const slotDescriptionPattern =
            /^\d{2}:\d{2} [AP]M - \d{2}:\d{2} [AP]M(?:, Selected for consultation)?$/;

        for (const slot of slots) {
            const description = await slot.getAttribute('content-desc');
            if (!description || !slotDescriptionPattern.test(description)) {
                continue;
            }

            const isEnabled = await slot.isEnabled();
            const clickable = await slot.getAttribute('clickable');

            if (
                isEnabled &&
                clickable === 'true' &&
                !description.includes('Selected for consultation')
            ) {
                await slot.click();
                return description;
            }
        }

        throw new Error(
            `No available time slots found among ${slots.length} matching slot controls.`
        );
    }

    async confirmSelectedTimeSlot(selectedTime) {
        const confirmButton = $(`~Confirm Time (${selectedTime})`);
        await confirmButton.waitForDisplayed({ timeout: 10000 });

        if (!(await confirmButton.isEnabled()) ||
            (await confirmButton.getAttribute('clickable')) !== 'true') {
            throw new Error(`Confirm Time button is not clickable for ${selectedTime}.`);
        }

        await confirmButton.click();
    }
}

export default new TimeSlotPickerPage();
