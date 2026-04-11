const BASE_URL = (import.meta.env.VITE_BACKEND_URL || "http://localhost:8000").replace(/\/$/, "")

export async function checkBackendHealth() {
	const response = await fetch(`${BASE_URL}/health`)

	if (!response.ok) {
		throw new Error(`Health check failed: ${response.status}`)
	}

	return response.json()
}
