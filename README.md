# WebdriverIO test project

This project contains end-to-end tests written with WebdriverIO 10, Mocha, and
JavaScript. It currently tests a demo login page in Chrome on an Android phone
and performs a basic addition in the phone's native MIUI Calculator.

## Project layout

- `wdio.conf.js` - Web/Chrome test configuration. It connects to the configured
  Android phone and runs the web specs.
- `wdio.calculator.conf.js` - Native Android configuration for the Calculator
  test. It extends the main config and launches `com.miui.calculator`.
- `test/specs/test.e2e.js` - Demo login test for
  `https://the-internet.herokuapp.com/login`.
- `test/specs/calculator.e2e.js` - Calculator test: enter `2 + 3` and assert
  that the display shows `5`.
- `test/pageobjects/` - Reusable page objects for the demo login test.
- `package.json` - WebdriverIO, Appium, and test dependencies.

The Calculator spec is excluded from `wdio.conf.js` because it needs a native
app session rather than Chrome. Run it with its own config.

## Requirements

- Node.js and npm.
- Android SDK Platform-Tools (`adb`) and a Java JDK for Appium's Android driver.
- An Android phone connected by a USB data cable, with USB debugging enabled and
  the computer authorized on the phone.
- Chrome for the web test and the MIUI Calculator app for the native test.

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

Run the web login test using the main config:

```powershell
npm run wdio
```

Run only that spec:

```powershell
npm run wdio -- --spec .\test\specs\test.e2e.js
```

Run the native Calculator test using its dedicated config:

```powershell
npx wdio run .\wdio.calculator.conf.js
```

To run both suites, run the web command and then the Calculator command. The
Calculator test is a separate run because it launches a native app instead of
Chrome.

## Add and maintain tests

- Add web specs under `test/specs/` and use the page objects in
  `test/pageobjects/` for reusable page interactions.
- Keep WebdriverIO commands asynchronous and `await` each command. Prefer
  accessible names or stable test IDs, and use WebdriverIO's auto-waiting
  assertions instead of fixed sleeps.
- Native Android specs need a native Appium capability (no `browserName`) and
  should be listed in `wdio.calculator.conf.js`. Keep native specs excluded
  from the web config so they are not accidentally run in Chrome.
- Calculator selectors use the MIUI Calculator resource IDs. If the app or
  device changes, inspect its accessible UI and update the selectors in
  `test/specs/calculator.e2e.js`.
- The web login test depends on internet access to the demo site. Update its
  page objects if the demo site's URL or controls change.

## Troubleshooting

- **`Neither ANDROID_HOME nor ANDROID_SDK_ROOT ...`**: set the SDK variables
  above, then open a new terminal.
- **Phone is missing or unauthorized**: check the USB cable, unlock the phone,
  enable USB debugging, and accept the computer authorization prompt.
- **`INSTALL_GRANT_RUNTIME_PERMISSIONS` on MIUI**: enable **USB debugging
  (Security settings)** and **Install via USB** in Developer options, then
  rerun the test.
- **Test starts but cannot reach the login page**: check that the phone has
  network access and can open the demo URL in Chrome.
- **`No Chromedriver found that can automate Chrome '...'`**: the web
  configuration enables Appium's scoped `chromedriver_autodownload` feature.
  Keep the device's Chrome browser updated and rerun the test so Appium can
  download and cache a matching ChromeDriver.

The Calculator spec and configuration are in place, but the latest run on the
connected phone was blocked by the MIUI permission error above. Treat it as
unverified until WebdriverIO reports the test as passed.
