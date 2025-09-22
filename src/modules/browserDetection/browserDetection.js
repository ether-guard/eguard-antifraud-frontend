import { BROWSERS_UADATA, BROWSERS_UA, MOBILE_BROWSERS, IOS_BROWSERS } from './browserRules.js'

const extractVersion = (regex, source) => source.match(regex)?.[1] ?? 'unknown'

const matchBrowser = (list, ua) => {
  for (const b of list) {
    const matched = typeof b.test === 'function' ? b.test(ua) : ua.includes(b.test)
    if (matched) return { name: b.name, version: extractVersion(b.regex, ua), confidence: b.confidence }
  }
  return null
}

export const detectBrowser = async () => {
  const ua = navigator.userAgent
  const uaData = navigator.userAgentData
  const isBrave = navigator.brave?.isBrave ? await navigator.brave.isBrave().catch(() => false) : false

  if (uaData?.brands?.length) {
    const brands = uaData.brands.map(b => b.brand.toLowerCase())
    const res = BROWSERS_UADATA.find(b => brands.includes(b.brand))
    if (res) return { name: res.name, version: extractVersion(res.regex, ua), confidence: res.confidence }
  }

  if (isBrave) return { name: 'Brave', version: extractVersion(/Chrome\/([\d.]+)/, ua), confidence: 99 }
  if (['arcOverlay', '__ARC_BRIDGE__', 'arcShell'].some(p => !!window[p])) return { name: 'Arc', version: extractVersion(/Arc\/([\d.]+)/, ua), confidence: 98 }
  if (/Arc\//i.test(ua)) return { name: 'Arc', version: extractVersion(/Arc\/([\d.]+)/, ua), confidence: 80 }

  return (
    matchBrowser(BROWSERS_UA, ua)
    ?? (/Android/.test(ua) && matchBrowser(MOBILE_BROWSERS, ua))
    ?? (/iPhone|iPad|iPod/.test(ua) && matchBrowser(IOS_BROWSERS, ua))
    ?? { name: 'Unknown', version: 'unknown', confidence: 30 }
  )
}

export const isAndroidDevice = async () => {
  const browser = await detectBrowser()
  return /Android/i.test(navigator.userAgent) || browser.name.includes('Android')
}
