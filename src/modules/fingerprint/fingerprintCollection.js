import { detectBrowser } from '../browserDetection'
import { getWebGLFingerprint } from '../utils'

const collectFingerprint = async () => {
  const browser = await detectBrowser()
  const battery = await navigator.getBattery?.().catch(() => null)
  const connection = navigator.connection || {}

  return {
    browser,
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    screen: {
      width: screen.width,
      height: screen.height,
      colorDepth: screen.colorDepth
    },
    hardware: {
      memory: navigator.deviceMemory ?? 'unknown',
      cores: navigator.hardwareConcurrency ?? 'unknown'
    },
    connection: {
      type: connection.type ?? 'unknown',
      effectiveType: connection.effectiveType ?? 'unknown',
      downlink: connection.downlink ?? 'unknown',
      rtt: connection.rtt ?? 'unknown'
    },
    battery: battery
      ? { level: battery.level, charging: battery.charging }
      : { level: 'unknown', charging: 'unknown' },
    webgl: getWebGLFingerprint(),
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    prefersDark: window.matchMedia('(prefers-color-scheme: dark)').matches
  }
}

export default collectFingerprint
