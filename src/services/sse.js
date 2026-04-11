const BASE_URL = (import.meta.env.VITE_BACKEND_URL || "http://localhost:8000").replace(/\/$/, "")
const STREAM_URL = `${BASE_URL}/stream`

export function connectSSE(callback, handlers = {}) {
  const { onOpen, onError } = handlers
  let source = null
  let reconnectTimer = null
  let closedManually = false

  const connect = () => {
    if (closedManually) {
      return
    }

    source = new EventSource(STREAM_URL)

    source.onopen = () => {
      if (onOpen) {
        onOpen()
      }
    }

    source.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        callback(data)
      } catch (err) {
        console.warn("Failed to parse SSE payload:", err)
      }
    }

    source.onerror = () => {
      console.warn("SSE connection lost, retrying...")
      if (onError) {
        onError()
      }
      if (source) {
        source.close()
      }
      reconnectTimer = setTimeout(connect, 3000)
    }
  }

  connect()

  return () => {
    closedManually = true
    if (reconnectTimer) {
      clearTimeout(reconnectTimer)
    }
    if (source) {
      source.close()
    }
  }
}
