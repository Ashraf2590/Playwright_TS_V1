const now = new Date();
const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}-${String(now.getMinutes()).padStart(2, "0")}-${String(now.getSeconds()).padStart(2, "0")}`;

module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    requireModule: ["tsx"],
    require: [
      "src/support/**/*.ts",
      "src/step-definitions/**/*.ts"
    ],
    format: [
      "progress-bar",
      `html:reports/cucumber-report_${timestamp}.html`
    ],
    parallel: 2
  }
};