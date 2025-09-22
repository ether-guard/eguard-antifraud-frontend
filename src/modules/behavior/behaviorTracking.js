const counters = {
  mouseMoves: 0,
  clicks: 0,
  scrolls: 0,
  focusChanges: 0
}

const inc = key => () => counters[key]++

let listenersActive = false

export const initBehaviorTracking = () => {
  if (listenersActive) return
  window.addEventListener('mousemove', inc('mouseMoves'))
  window.addEventListener('click', inc('clicks'))
  window.addEventListener('scroll', inc('scrolls'))
  window.addEventListener('blur', inc('focusChanges'))
  window.addEventListener('focus', inc('focusChanges'))
  listenersActive = true
}

export const stopBehaviorTracking = () => {
  if (!listenersActive) return
  window.removeEventListener('mousemove', inc('mouseMoves'))
  window.removeEventListener('click', inc('clicks'))
  window.removeEventListener('scroll', inc('scrolls'))
  window.removeEventListener('blur', inc('focusChanges'))
  window.removeEventListener('focus', inc('focusChanges'))
  listenersActive = false
}

export const getBehaviorSnapshot = () => ({ ...counters })
export const resetBehaviorCounters = () => Object.keys(counters).forEach(k => counters[k] = 0)
