# WebdriverIO test project

This project contains end-to-end tests written with WebdriverIO 10, Mocha, and
JavaScript. It tests the Vorqard Patient app and performs a basic addition in
the phone's native MIUI Calculator.

## Project layout

- `wdio.conf.js` - Native Android configuration for the Vorqard Patient app.
- `test/specs/doctor-details.e2e.js` - Verifies doctor details in the patient
  app.
- `test/specs/slot-booking.e2e.js` - Verifies appointment slot selection and
  booking in the patient app.
- `test/pageobjects/` - Shared page objects for the patient app's home,
  appointment, time-slot picker, and booking confirmation screens.
- `reports/html-reports/` - Generated per-run HTML and aggregated reports.
- `wdio.calculator.conf.js` - Native Android configuration for the Calculator
  test. It extends the main config and launches `com.miui.calculator`.
- `test/specs/calculator.e2e.js` - Calculator test: enter `2 + 3` and assert
  that the display shows `5`.
- `package.json` - WebdriverIO, Appium, and test dependencies.

The Calculator spec is excluded from `wdio.conf.js` because it needs a
different native app session. Run it with its own config.

## Requirements

- Node.js and npm.
- Android SDK Platform-Tools (`adb`) and a Java JDK for Appium's Android driver.
- An Android phone connected by a USB data cable, with USB debugging enabled and
  the computer authorized on the phone.
- The Vorqard Patient app and MIUI Calculator app installed on the phone.

Install the project dependencies from the project directory:

```powershell
npm install
```

Appium and the UiAutomator2 driver are project dependencies. The Appium service
starts automatically when a WebdriverIO run begins; you do not need to start
Appium separately.

## Configure the Android SDK and phone

For the default Android SDK location on Windows, set the SDK variables in the
current PowerShell session and check the connected device:

```powershell
$sdk = "$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_HOME = $sdk
$env:ANDROID_SDK_ROOT = $sdk
$env:Path = "$sdk\platform-tools;$env:Path"
adb devices -l
```

The device should appear with status `device`. If it shows `unauthorized`,
unlock the phone and accept the USB debugging prompt.

To keep the SDK variables for future terminals, set them at user scope and
restart VS Code:

```powershell
$sdk = "$env:LOCALAPPDATA\Android\Sdk"
[Environment]::SetEnvironmentVariable('ANDROID_HOME', $sdk, 'User')
[Environment]::SetEnvironmentVariable('ANDROID_SDK_ROOT', $sdk, 'User')
```

The current configs contain a device-specific `appium:udid`. If you connect a
different phone, get its ID with `adb devices -l` and update `appium:udid` in
both `wdio.conf.js` and `wdio.calculator.conf.js`.

For Xiaomi/MIUI phones, Appium may also need **USB debugging (Security
settings)** and **Install via USB** enabled under **Developer options**. Accept
any confirmation prompts. Without these permissions, Appium may fail before
the test starts with an `INSTALL_GRANT_RUNTIME_PERMISSIONS` error.

## Run tests

Run the patient-app tests using the main config:

```powershell
npx wdio run .\wdio.conf.js
```

Run only the doctor-details spec:

```powershell
npx wdio run .\wdio.conf.js --spec .\test\specs\doctor-details.e2e.js
```

Run only the slot-booking spec:

```powershell
npx wdio run .\wdio.conf.js --spec .\test\specs\slot-booking.e2e.js
```

Run the native Calculator test using its dedicated config:

```powershell
npx wdio run .\wdio.calculator.conf.js
```

To run both suites, run the patient app command and then the Calculator
command. The Calculator test is a separate run because it launches a
different native app.

## Add and maintain tests

- Add specs under `test/specs/`.
- Keep WebdriverIO commands asynchronous and `await` each command. Prefer
  accessible names or stable test IDs, and use WebdriverIO's auto-waiting
  assertions instead of fixed sleeps.
- Native Android specs need a native Appium capability (no `browserName`).
  Keep specs for other apps excluded from `wdio.conf.js` and run them with
  their own config.
- Calculator selectors use the MIUI Calculator resource IDs. If the app or
  device changes, inspect its accessible UI and update the selectors in
  `test/specs/calculator.e2e.js`.
## Troubleshooting

- **`Neither ANDROID_HOME nor ANDROID_SDK_ROOT ...`**: set the SDK variables
  above, then open a new terminal.
- **Phone is missing or unauthorized**: check the USB cable, unlock the phone,
  enable USB debugging, and accept the computer authorization prompt.
- **`INSTALL_GRANT_RUNTIME_PERMISSIONS` on MIUI**: enable **USB debugging
  (Security settings)** and **Install via USB** in Developer options, then
  rerun the test.
The Calculator spec and configuration are in place, but the latest run on the
connected phone was blocked by the MIUI permission error above. Treat it as
unverified until WebdriverIO reports the test as passed.
