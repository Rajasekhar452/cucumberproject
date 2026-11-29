
module.exports = {
    default: {
        paths: ["features/**/*.feature"],

        requireModule: ["tsx/cjs"],

        require: ["step-definitions1/**/*.ts"],

        format: [
    "progress",
    "summary",
    "html:Cucumber-Reports/cucumber-report.html"
     ],

        formatOptions: {
            resultsDir: "allure-results"
        }
    }
};
