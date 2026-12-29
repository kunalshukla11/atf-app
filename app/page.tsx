"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

type DatabaseCheck = "idle" | "checking" | "yes" | "no"

const statusText: Record<DatabaseCheck, string> = {
  idle: "Not checked yet",
  checking: "Checking…",
  yes: "Yes",
  no: "No",
}

export default function Page() {
  const [status, setStatus] = useState<DatabaseCheck>("idle")

  async function checkDatabase() {
    setStatus("checking")

    try {
      const response = await fetch("/api/test", {
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      })
      const databaseResponded =
        response.ok && (await response.text()).trim() === "hello"

      setStatus(databaseResponded ? "yes" : "no")
    } catch {
      setStatus("no")
    }
  }

  return (
    <main className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col items-start gap-4">
        <h1 className="text-xl font-medium">AimtoFit</h1>
        <Button onClick={checkDatabase} disabled={status === "checking"}>
          Hello
        </Button>
        <div role="status" className="text-sm">
          <p>Database reachable: {statusText[status]}</p>
          {status === "yes" && <p className="mt-1">hello</p>}
        </div>
      </div>
    </main>
  )
}
