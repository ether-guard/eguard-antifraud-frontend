import { log, error, renderSnapshot } from './modules/utils'
import { initBehaviorTracking, resetBehaviorCounters, stopBehaviorTracking } from './modules/behavior'
import { getSnapshot } from './modules/services/snapshotService'
import { sendSnapshot, sendFinalSnapshot } from './modules/network/transmission'

const DEFAULT_INTERVAL_SECONDS = 5
const SDKState = { isDebug: false, intervalId: null, unloadHandler: null, startTime: null, initialized: false }

const initSDK = ({ endpoint, userId, context, seconds, debugElement, onSnapshot, debug = false }) => {
  if (SDKState.initialized) return
  SDKState.initialized = true
  SDKState.isDebug = debug
  window._antiFraudSdkDebug = debug

  SDKState.startTime = Date.now()
  const INTERVAL_MS = (seconds ?? DEFAULT_INTERVAL_SECONDS) * 1000

  initBehaviorTracking()

  const sendPeriodicSnapshot = () => {
    getSnapshot('periódico', userId, context, SDKState.startTime)
      .then(data => sendSnapshot(endpoint, data, 'periódico', debugElement, debug, onSnapshot))
      .then(() => resetBehaviorCounters())
      .catch(e => error(e))
  }

  getSnapshot('inicial', userId, context, SDKState.startTime)
    .then(data => sendSnapshot(endpoint, data, 'inicial', debugElement, debug, onSnapshot))
    .catch(e => error(e))

  SDKState.intervalId = setInterval(sendPeriodicSnapshot, INTERVAL_MS)

  SDKState.unloadHandler = async () => {
    clearInterval(SDKState.intervalId)
    stopBehaviorTracking()
    try {
      const data = await getSnapshot('final', userId, context, SDKState.startTime)
      await sendFinalSnapshot(endpoint, data, debugElement)
    } catch {}
  }

  window.addEventListener('beforeunload', SDKState.unloadHandler)
  renderSnapshot(`SDK iniciado. Enviando para ${endpoint}`, {}, debugElement, debug)
}

const stopSDK = () => {
  if (!SDKState.initialized) return
  clearInterval(SDKState.intervalId)
  if (SDKState.unloadHandler) window.removeEventListener('beforeunload', SDKState.unloadHandler)
  stopBehaviorTracking()
  SDKState.initialized = false
  SDKState.isDebug = false
  log('SDK stopped!')
}

if (typeof window !== 'undefined') {
  window.initSDK = initSDK
  window.stopSDK = stopSDK
}

export default initSDK
