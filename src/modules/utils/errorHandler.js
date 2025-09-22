export const log = (...args) => {
  if (window._antiFraudSdkDebug) console.log(...args)
}

export const error = (...args) => {
  if (window._antiFraudSdkDebug) console.error(...args)
}
