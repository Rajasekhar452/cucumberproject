
module.exports = {
    default: {
        paths: ["features/**/*.feature"],

        requireModule: ["tsx/cjs"],

        require: ["step-definitions1/**/*.ts"],

        format: [
            "progress",
            "allure-cucumberjs/reporter",
            "html:reports/cucumber-report.html"
        ],

        formatOptions: {
            resultsDir: "allure-results"
        }
    }
};
