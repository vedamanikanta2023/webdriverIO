import { expect } from '@wdio/globals';

describe('Vorqard Patient App - Doctor Details', () => {

    it('should display correct details for Dr. Raju', async () => {

        // Step 1: Verify Nearby Doctors section
        const nearbyDoctors = await $(
            'android=new UiSelector().text("Nearby Doctors")'
        );

        await nearbyDoctors.waitForDisplayed({ timeout: 15000 });
        await expect(nearbyDoctors).toBeDisplayed();

        // Step 2: Verify Dr. Raju is displayed
        const doctorName = await $(
            'android=new UiSelector().text("Dr. Raju")'
        );

        await doctorName.waitForDisplayed({ timeout: 15000 });
        await expect(doctorName).toBeDisplayed();

        // Step 3: Click Book Appointment on Dr. Raju's card
        const doctorCard = await $(
            'android=new UiSelector().descriptionContains("Dr. Raju, Cardiology")'
        );

        await doctorCard.waitForDisplayed({ timeout: 10000 });

        const bookAppointment = await doctorCard.$('~Book\nAppointment');

        await bookAppointment.waitForDisplayed({ timeout: 10000 });
        await bookAppointment.click();

        // Step 4: Verify doctor details on appointment screen
        const details = [
            'Dr. Raju',
            'Cardiology',
            'Raju Hospital',
            'Consultation Mode',
            'In-Person',
            'In-Person Consultation',
            'Select Date & Time',
            'Consultation Fee',
            '₹1'
        ];

        for (const detail of details) {

            const matchingElements = await $$(
                `android=new UiSelector().text("${detail}")`
            );

            if (matchingElements.length === 0) {
                throw new Error(`No element found for "${detail}"`);
            }

            const element = matchingElements[0];

            await element.waitForDisplayed({ timeout: 10000 });

            await expect(element).toBeDisplayed();

            console.log(`Verified: ${detail}`);
        }

    });

});
