export function connectSSE(callback) {
  const source = new EventSource("http://localhost:5000/stream")

  source.onmessage = (event) => {
    const data = JSON.parse(event.data)
    callback(data)
  }

  source.onerror = () => {
    console.warn("SSE connection lost, retrying...")
    source.close()
    setTimeout(() => connectSSE(callback), 3000)
  }
}
