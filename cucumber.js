module.exports = {
  default: {
    require: [
      "hooks/*.ts",
      "features/step-definitions/*.ts"
    ],
    requireModule: [
      "ts-node/register"
    ],
    paths: [
      "features/*.feature"
    ],
    format: [
      "progress"
    ]
  }
}