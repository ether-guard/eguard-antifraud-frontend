import { renderSnapshot, error, log } from '../utils'

export const sendSnapshot = async (endpoint, data, type, debugElement, debug, onSnapshot) => {
  log('sendSnapshot chamado', type)
  try {
    const body = JSON.stringify(data)
    log('Enviando snapshot', type, body)

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'cdxPibmXur4kzGt4SQq0KUpbpXIqLFy7IeKDGAOe'
      },
      body
    })

    const text = await res.text()
    log('Resposta fetch', res.status, text)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const json = JSON.parse(text)
    renderSnapshot(`Snapshot ${type} enviado`, json, debugElement, debug)

    if (typeof onSnapshot === 'function') onSnapshot(json)
    return json
  } catch (e) {
    error('Erro em sendSnapshot:', e)
    renderSnapshot(`Erro ao enviar ${type}: ${e.message}`, null, debugElement, debug, true)
    throw e
  }
}

export const sendFinalSnapshot = async (endpoint, data, debugElement) => {
  try {
    const sent = navigator.sendBeacon(endpoint, JSON.stringify(data))
    if (!sent) {
      const minimal = JSON.stringify({
        userId: data.userId,
        context: data.context,
        eventType: 'final',
        timestamp: new Date().toISOString(),
        metadata: data.metadata
      })

      navigator.sendBeacon(endpoint, minimal)
      renderSnapshot('Fallback: Snapshot final enviado com metadata', {}, debugElement, debug)
    } else
      renderSnapshot('Snapshot final enviado via sendBeacon', data, debugElement, debug)
  } catch {}
}
