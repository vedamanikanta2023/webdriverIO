class TimeSlotPickerPage {
    get heading() {
        return $('android=new UiSelector().text("Available Time Slots")');
    }

    get slots() {
        return $$('//android.widget.ScrollView//android.view.ViewGroup[@content-desc]');
    }

    get selectedSlot() {
        return $('android=new UiSelector().descriptionContains("Selected for consultation")');
    }

    async selectFirstAvailableSlot() {
        for (const slot of await this.slots) {
            const description = await slot.getAttribute('content-desc');
            const isEnabled = await slot.isEnabled();
            const isClickable = await slot.getAttribute('clickable');

            if (
                description &&
                isEnabled &&
                isClickable === 'true' &&
                !description.includes('Selected for consultation')
            ) {
                await slot.click();
                return description;
            }
        }

        throw new Error('No available time slots found.');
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
