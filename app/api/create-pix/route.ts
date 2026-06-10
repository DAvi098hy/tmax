import { NextRequest, NextResponse } from "next/server"
import { AbacatePay } from "@abacatepay/sdk"

const PLAN_AMOUNTS: Record<string, number> = {
  basic: 990,     // R$ 9,90
  lifetime: 1590, // R$ 15,90
}

const PLAN_DESCRIPTIONS: Record<string, string> = {
  basic: "Dotado Máximo — Plano Básico",
  lifetime: "Dotado Máximo — Acesso Vitalício + 6 Bônus",
}

// Função para gerar CPF válido aleatório (necessário para a API V1)
function generateCPF() {
  const randomDigit = () => Math.floor(Math.random() * 10)
  const n = Array.from({length: 9}, randomDigit)
  let d1 = 0, d2 = 0
  for(let i = 0; i < 9; i++) {
    d1 += n[i] * (10 - i)
    d2 += n[i] * (11 - i)
  }
  d1 = 11 - (d1 % 11)
  if (d1 >= 10) d1 = 0
  d2 += d1 * 2
  d2 = 11 - (d2 % 11)
  if (d2 >= 10) d2 = 0
  return n.join('') + d1 + d2
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, planType } = body as {
      name: string
      phone: string
      planType: "basic" | "lifetime"
    }

    if (!name || !phone || !planType) {
      return NextResponse.json(
        { error: "Campos obrigatórios ausentes." },
        { status: 400 }
      )
    }

    const amount = PLAN_AMOUNTS[planType]
    const description = PLAN_DESCRIPTIONS[planType]

    if (!amount) {
      return NextResponse.json(
        { error: "Tipo de plano inválido." },
        { status: 400 }
      )
    }

    const cleanPhone = phone.replace(/\D/g, "")
    const generatedEmail = `${cleanPhone}@dotadomaximo.com.br`
    const generatedTaxId = generateCPF()
    
    const apiKey = process.env.ABACATEPAY_API_KEY!

    console.log("[create-pix] Chamando API V1 diretamente para gerar QR Code puro")
    
    // Faz a chamada direta para a API V1 para evitar o bug da V2
    const res = await fetch("https://api.abacatepay.com/v1/pixQrCode/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        amount,
        customer: {
          name: name.trim(),
          email: generatedEmail,
          cellphone: cleanPhone,
          taxId: generatedTaxId
        }
      })
    })

    const result = await res.json()
    console.log("[create-pix] Resultado V1:", result.success ? "Sucesso" : result.error)

    if (result.success && result.data?.brCode) {
      return NextResponse.json({ 
        id: result.data.id, 
        brCode: result.data.brCode, 
        brCodeBase64: result.data.brCodeBase64 
      })
    } else {
      return NextResponse.json({ 
        error: result.error || "Falha ao gerar QR Code na API."
      }, { status: 422 })
    }

  } catch (error: unknown) {
    console.error("[create-pix] erro interno:", error)
    const msg = error instanceof Error ? error.message : String(error)
    return NextResponse.json(
      { error: `Erro interno: ${msg}` },
      { status: 500 }
    )
  }
}
