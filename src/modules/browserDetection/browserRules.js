export const BROWSERS_UADATA = [
  { brand: 'arc browser', name: 'Arc', regex: /Arc\/([\d.]+)/, confidence: 98 },
  { brand: 'opera', name: 'Opera', regex: /OPR\/([\d.]+)/, confidence: 98 },
  { brand: 'edge', name: 'Edge', regex: /Edg\/([\d.]+)/, confidence: 98 },
  { brand: 'vivaldi', name: 'Vivaldi', regex: /Vivaldi\/([\d.]+)/, confidence: 98 },
  { brand: 'firefox', name: 'Firefox', regex: /Firefox\/([\d.]+)/, confidence: 98 },
  { brand: 'chrome', name: 'Chrome', regex: /Chrome\/([\d.]+)/, confidence: 90 },
  { brand: 'samsung internet', name: 'Samsung Internet', regex: /SamsungBrowser\/([\d.]+)/, confidence: 90 },
  { brand: 'ucbrowser', name: 'UC Browser', regex: /UCBrowser\/([\d.]+)/, confidence: 85 }
]

export const BROWSERS_UA = [
  { test: ua => ua.includes('Opera GX'), name: 'Opera GX', regex: /OPR\/([\d.]+)/, confidence: 98 },
  { test: ua => ua.includes('OPR'), name: 'Opera', regex: /OPR\/([\d.]+)/, confidence: 98 },
  { test: ua => ua.includes('Edg') && navigator.vendor === 'Microsoft Corporation', name: 'Edge', regex: /Edg\/([\d.]+)/, confidence: 95 },
  { test: ua => ua.includes('Vivaldi') || window.vivaldi, name: 'Vivaldi', regex: /Vivaldi\/([\d.]+)/, confidence: 95 },
  { test: ua => ua.includes('Firefox'), name: 'Firefox', regex: /Firefox\/([\d.]+)/, confidence: 95 },
  { test: ua => /^((?!chrome|android).)*safari/i.test(ua) && navigator.vendor.includes('Apple'), name: 'Safari', regex: /Version\/([\d.]+)/, confidence: 90 },
  { test: ua => window.chrome && navigator.vendor === 'Google Inc.' && !ua.includes('OPR') && !ua.includes('Edg'), name: 'Chrome', regex: /Chrome\/([\d.]+)/, confidence: 90 },
  { test: ua => ua.includes('Chromium'), name: 'Chromium', regex: /Chromium\/([\d.]+)/, confidence: 85 }
]

export const MOBILE_BROWSERS = [
  { test: ua => /Chrome\/[\d.]+ Mobile/.test(ua), name: 'Chrome Mobile', regex: /Chrome\/([\d.]+)/, confidence: 85 },
  { test: ua => /Firefox\/[\d.]+ Mobile/.test(ua), name: 'Firefox Mobile', regex: /Firefox\/([\d.]+)/, confidence: 85 },
  { test: ua => /SamsungBrowser\/[\d.]+/.test(ua), name: 'Samsung Internet', regex: /SamsungBrowser\/([\d.]+)/, confidence: 85 },
  { test: ua => /UCBrowser\/[\d.]+/.test(ua), name: 'UC Browser', regex: /UCBrowser\/([\d.]+)/, confidence: 80 }
]

export const IOS_BROWSERS = [
  { test: ua => /CriOS\/[\d.]+/.test(ua), name: 'Chrome iOS', regex: /CriOS\/([\d.]+)/, confidence: 85 },
  { test: ua => /FxiOS\/[\d.]+/.test(ua), name: 'Firefox iOS', regex: /FxiOS\/([\d.]+)/, confidence: 85 },
  { test: ua => /Version\/[\d.]+ Safari/.test(ua), name: 'Safari iOS', regex: /Version\/([\d.]+)/, confidence: 90 }
]
