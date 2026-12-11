import { useEffect, useState } from "react"
import { getHealth } from "../api/health"

export function BackendStatus() {
  const [status, setStatus] = useState("Checking...")

  useEffect(() => {
    getHealth()
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("Unavailable"))
  }, [])

  return <p>Backend status: {status}</p>
}
