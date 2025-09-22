export const getCanvasFingerprint = async hashFn => {
  try {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    ctx.textBaseline = 'top'
    ctx.font = '14px Arial'
    ctx.fillStyle = '#f60'
    ctx.fillRect(0, 0, 100, 20)
    ctx.fillStyle = '#069'
    ctx.fillText('canvas fingerprint', 2, 15)
    return await hashFn(canvas.toDataURL())
  } catch {
    return null
  }
}

export const getWebGLFingerprint = () => {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!gl) return null
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    return {
      vendor: info ? gl.getParameter(info.UNMASKED_VENDOR_WEBGL) : null,
      renderer: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : null
    }
  } catch {
    return null
  }
}

export const hashString = async str => {
  if (!(window.isSecureContext && window.crypto && window.crypto.subtle))
    return `insecure-${btoa(unescape(encodeURIComponent(str))).slice(0,16)}`
  const buffer = new TextEncoder().encode(str)
  const hash = await crypto.subtle.digest('SHA-256', buffer)
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}
