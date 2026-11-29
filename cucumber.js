
module.exports = {
    default: {
        paths: ["features/**/*.feature"],

        requireModule: ["tsx/cjs"],

        require: ["step-definitions1/**/*.ts"],

        format: [
            "progress",
            "summary",
            "allure-cucumberjs/reporter",
            "html:reports/cucumber-report.html"
        ],

        formatOptions: {
            resultsDir: "allure-results"
        }
    }
};
