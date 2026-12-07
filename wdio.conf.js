import { ReportAggregator } from "@wdio/html-reporter";

let reportAggregator;

export const config = {
    //
    // Runner Configuration
    //
    runner: "local",

    port: 4723,

    //
    // Android Device and Application Configuration
    //
    capabilities: [
        {
            platformName: "Android",
            "appium:deviceName": "Xiaomi Phone",
            "appium:udid": "7ff9ca8b0406",
            "appium:automationName": "UiAutomator2",

            // Patient application
            "appium:appPackage": "com.abhivorn.vorqard.patient",
            "appium:appActivity": "com.abhivorn.vorqard.patient.MainActivity",

            // Keep app data between test sessions
            "appium:noReset": true,

            // Xiaomi Android compatibility
            "appium:ignoreHiddenApiPolicyError": true
        }
    ],

    //
    // Specify Test Files
    //
    specs: ["./test/specs/**/*.js"],

    exclude: [
        "./test/specs/calculator.e2e.js"
    ],

    //
    // Maximum Parallel Instances
    //
    maxInstances: 1,

    //
    // Test Configurations
    //
    logLevel: "info",

    bail: 0,

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    //
    // Appium Service Configuration
    //
    services: [
        [
            "appium",
            {
                args: {
                    allowInsecure: "uiautomator2:chromedriver_autodownload"
                }
            }
        ]
    ],
    reporters: [
        "spec",
        [
            "html",
            {
                outputDir: "./reports/html-reports/",
                filename: "report.html",
                reportTitle: "Patient App Automation Report",
                produceHtml: true,
            },
        ],
    ],
    onPrepare: function () {
        reportAggregator = new ReportAggregator({
            outputDir: "./reports/html-reports/",
            filename: "master-report.html",
            reportTitle: "Patient App Automation Report",
            showInBrowser: true,
            linkScreenshots: true,
            collapseTests: false,
        });

        reportAggregator.clean();
    },

    onComplete: async function () {
        await reportAggregator.createReport();
    },

    //
    // Test Framework
    //
    framework: "mocha",

    //
    // Mocha Configuration
    //
    mochaOpts: {
        ui: "bdd",
        timeout: 60000
    }

};
