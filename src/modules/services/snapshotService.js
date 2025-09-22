import { getBehaviorSnapshot } from '../behavior'
import { getCanvasFingerprint, hashString, log } from '../utils'
import collectFingerprint from '../fingerprint/fingerprintCollection'

const SDK_VERSION = '1.0.0'

const isSecureContext = Boolean(
  window.isSecureContext
  && window.crypto
  && window.crypto.subtle
)

export const getSnapshot = async (eventType, userId, context, startTime) => {
  log('getSnapshot chamado', eventType)

  let fingerprintRaw = {}
  let canvasHash = null
  let fingerprintHash = null

  try {
    if (window.isSecureContext && window.crypto && window.crypto.subtle) {
      canvasHash = await getCanvasFingerprint(hashString).catch(() => null)
      fingerprintRaw = await collectFingerprint().catch(() => ({}))
      fingerprintHash = await hashString(JSON.stringify(fingerprintRaw)).catch(() => null)
    } else
      log('Unsafe context: skipping fingerprint collection')

  } catch {
    log('Erro ignorado em fingerprint')
  }

  return {
    userId: userId || null,
    context: context || null,
    eventType,
    timestamp: new Date().toISOString(),
    page: {
      url: location.href,
      referrer: document.referrer || null
    },
    fingerprint: {
      ...fingerprintRaw,
      canvasHash: canvasHash || null,
      fingerprintHash: fingerprintHash || null
    },
    behavior: {
      timeOnPage: Date.now() - startTime,
      ...getBehaviorSnapshot()
    },
    metadata: {
      sdkVersion: SDK_VERSION,
      secureContext: isSecureContext
    }
  }
}
