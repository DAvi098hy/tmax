import { type NextRequest, NextResponse } from "next/server"

const N8N_WEBHOOK_URL = "https://n8n.davimacedo.online/webhook/quiz-tracking"

export async function POST(request: NextRequest) {
  try {
    // Parse the incoming quiz data from the frontend
    const data = await request.json()

    // Forward the data to n8n webhook server-side
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      console.error("[v0] n8n webhook failed:", response.status, response.statusText)
      return NextResponse.json({ error: "Failed to send data to tracking service" }, { status: 500 })
    }

    // Return success response
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] Error in quiz-proxy:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
