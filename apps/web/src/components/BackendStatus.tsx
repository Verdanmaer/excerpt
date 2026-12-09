import { useEffect, useState } from "react"

interface HealthResponse {
  status: string
}

export function BackendStatus() {
  const [status, setStatus] = useState("Checking...")

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch("/api/health")

        if (!response.ok) {
          throw new Error("Backend request failed")
        }

        const data: HealthResponse = await response.json()

        setStatus(data.status)
      } catch {
        setStatus("Unavailable")
      }
    }

    checkBackend()
  }, [])

  return <p>Backend status: {status}</p>
}
