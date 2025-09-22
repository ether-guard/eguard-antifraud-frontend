export const renderSnapshot = (msg, data, debugElement, isDebug = false, keepOldOnError = false) => {
  const time = new Date().toLocaleTimeString()
  const html = `
    <strong>[${time}] ${msg}</strong>
    ${data ? `<pre>${JSON.stringify(data, null, 2)}</pre>` : ''}
  `
  if (debugElement) {
    if (keepOldOnError) return
    debugElement.innerHTML = html
  }

  if (isDebug)
    console.log('[SDK]', msg, data)
}
