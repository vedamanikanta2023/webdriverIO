import { config as baseConfig } from './wdio.conf.js'

export const config = {
    ...baseConfig,
    specs: ['./test/specs/calculator.e2e.js'],
    exclude: [],
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'My Personal Phone',
        'appium:udid': '7ff9ca8b0406',
        'appium:automationName': 'UiAutomator2',
        'appium:ignoreHiddenApiPolicyError': true,
        'appium:appPackage': 'com.miui.calculator',
        'appium:appActivity': 'com.miui.calculator.cal.CalculatorActivity',
        'appium:noReset': true
    }]
}
