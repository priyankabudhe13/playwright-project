module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    requireModule: ["ts-node/register/transpile-only"],
    require: ["src/support/**/*.ts", "features/step-definitions/**/*.ts"],
    format: ["progress", "summary"],
    publishQuiet: true
  }
};