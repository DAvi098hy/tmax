import { NextRequest, NextResponse } from "next/server"
import { AbacatePay } from "@abacatepay/sdk"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json(
        { error: "ID do PIX não informado." },
        { status: 400 }
      )
    }

    const apiKey = process.env.ABACATEPAY_API_KEY!

    // Faz a chamada direta para a API V1
    const res = await fetch(`https://api.abacatepay.com/v1/pixQrCode/check?id=${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      }
    })

    const result = await res.json()
    console.log("[check-pix] resultado V1:", JSON.stringify(result))

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Erro ao verificar status." },
        { status: 422 }
      )
    }

    const status: string = (result.data?.status ?? "").toUpperCase()
    return NextResponse.json({ status })
  } catch (error: unknown) {
    console.error("[check-pix] erro:", error)
    const msg = error instanceof Error ? error.message : String(error)
    return NextResponse.json(
      { error: `Erro interno: ${msg}` },
      { status: 500 }
    )
  }
}
