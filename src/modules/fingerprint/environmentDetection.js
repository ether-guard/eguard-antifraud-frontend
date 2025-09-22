export const isHeadless = () => {
  navigator.webdriver ||
  !window.chrome ||
  !navigator.languages?.length
}

export const detectEmulator = () => {
  /(Android Emulator|Genymotion|Emulator)/.test(navigator.userAgent || '')
}

export const detectRooted = battery => {
  battery ? battery.level === 0 || battery.level === 1 : false
}
