"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { createPortal } from "react-dom"
import {
  X,
  Copy,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  QrCode,
  ShieldCheck,
  PartyPopper,
} from "lucide-react"

type Step = "form" | "qrcode" | "success"
type PlanType = "basic" | "lifetime"

interface PixModalProps {
  isOpen: boolean
  onClose: () => void
  planType: PlanType
  planLabel: string
  planPrice: string
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11)
  if (digits.length <= 2) return digits
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

const EXPIRES_IN_SECONDS = 1800

function PixModalContent({
  isOpen,
  onClose,
  planType,
  planLabel,
  planPrice,
}: PixModalProps) {
  const [step, setStep] = useState<Step>("form")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [nameError, setNameError] = useState("")
  const [phoneError, setPhoneError] = useState("")
  const [loading, setLoading] = useState(false)
  const [brCode, setBrCode] = useState("")
  const [brCodeBase64, setBrCodeBase64] = useState("")
  const [checkoutUrl, setCheckoutUrl] = useState("")
  const [copied, setCopied] = useState(false)
  const [timeLeft, setTimeLeft] = useState(EXPIRES_IN_SECONDS)
  const [apiError, setApiError] = useState("")
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const pixIdRef = useRef<string>("")

  // Reset when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep("form")
      setName("")
      setPhone("")
      setNameError("")
      setPhoneError("")
      setApiError("")
      setBrCode("")
      setBrCodeBase64("")
      setCheckoutUrl("")
      setTimeLeft(EXPIRES_IN_SECONDS)
      pixIdRef.current = ""
    }
  }, [isOpen])

  // Prevent body scroll when modal open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  // Countdown timer on qrcode step
  useEffect(() => {
    if (step === "qrcode" && !checkoutUrl) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [step, checkoutUrl])

  // Cleanup on close
  useEffect(() => {
    if (!isOpen) {
      if (pollingRef.current) clearInterval(pollingRef.current)
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isOpen])

  const startPolling = useCallback((id: string) => {
    pollingRef.current = setInterval(async () => {
      try {
        const res = await fetch(`/api/check-pix?id=${id}`)
        const data = await res.json()
        const status: string = (data.status ?? "").toUpperCase()
        if (status === "PAID" || status === "COMPLETED" || status === "APPROVED") {
          clearInterval(pollingRef.current!)
          if (timerRef.current) clearInterval(timerRef.current)
          setStep("success")
        }
      } catch {
        // silent
      }
    }, 3000)
  }, [])

  const validateForm = () => {
    let valid = true
    if (!name || name.trim().length < 2) {
      setNameError("Informe o seu nome.")
      valid = false
    } else {
      setNameError("")
    }
    const digits = phone.replace(/\D/g, "")
    if (digits.length < 10) {
      setPhoneError("Informe um telefone válido com DDD.")
      valid = false
    } else {
      setPhoneError("")
    }
    return valid
  }

  const handleGeneratePix = async () => {
    if (!validateForm()) return
    setLoading(true)
    setApiError("")
    try {
      const res = await fetch("/api/create-pix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, planType }),
      })
      const data = await res.json()
      if (!res.ok) {
        setApiError(data.error || "Erro ao gerar PIX. Tente novamente.")
        return
      }
      pixIdRef.current = data.id
      
      if (data.url) {
        setCheckoutUrl(data.url)
        setStep("qrcode")
        startPolling(data.id)
      } else {
        setBrCode(data.brCode)
        setBrCodeBase64(data.brCodeBase64)
        setStep("qrcode")
        startPolling(data.id)
      }
    } catch {
      setApiError("Erro de conexão. Verifique sua internet e tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(brCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
  }

  if (!isOpen) return null

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "440px",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "1rem",
          background: "linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 100%)",
          border: "1px solid rgba(34,197,94,0.3)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.8)",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            zIndex: 10,
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#9ca3af",
            display: "flex",
            alignItems: "center",
          }}
          aria-label="Fechar"
        >
          <X size={22} />
        </button>

        {/* Header */}
        <div
          style={{
            padding: "1.5rem 1.5rem 1rem",
            textAlign: "center",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
            <QrCode size={18} color="#4ade80" />
            <span style={{ color: "#4ade80", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Pagamento PIX
            </span>
          </div>
          <p style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", margin: "0.25rem 0 0" }}>{planLabel}</p>
          <p style={{ color: "#4ade80", fontWeight: 800, fontSize: "2rem", margin: "0.1rem 0 0" }}>{planPrice}</p>
          <p style={{ color: "#6b7280", fontSize: "0.75rem", margin: "0.25rem 0 0" }}>Pagamento único • Acesso imediato</p>
        </div>

        {/* Body */}
        <div style={{ padding: "1.5rem" }}>

          {/* ── FORM ── */}
          {step === "form" && (
            <div>
              <p style={{ color: "#d1d5db", fontSize: "0.875rem", textAlign: "center", marginBottom: "1.25rem" }}>
                Informe seu <strong style={{ color: "#fff" }}>nome</strong> e{" "}
                <strong style={{ color: "#fff" }}>telefone</strong> para receber o acesso após o pagamento.
              </p>

              {/* Nome */}
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ color: "#9ca3af", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "0.375rem" }}>
                  SEU NOME
                </label>
                <div style={{ position: "relative" }}>
                  <Mail size={15} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "#6b7280" }} />
                  <input
                    id="pix-name"
                    type="text"
                    value={name}
                    onChange={(e) => { setName(e.target.value); if (nameError) setNameError("") }}
                    placeholder="Seu nome"
                    style={{
                      width: "100%",
                      paddingLeft: "2.25rem",
                      paddingRight: "1rem",
                      paddingTop: "0.75rem",
                      paddingBottom: "0.75rem",
                      borderRadius: "0.5rem",
                      background: "rgba(255,255,255,0.07)",
                      border: nameError ? "1px solid #f87171" : "1px solid rgba(255,255,255,0.12)",
                      color: "#fff",
                      fontSize: "0.875rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                {nameError && <p style={{ color: "#f87171", fontSize: "0.75rem", marginTop: "0.25rem" }}>{nameError}</p>}
              </div>

              {/* Phone */}
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ color: "#9ca3af", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "0.375rem" }}>
                  WHATSAPP / TELEFONE
                </label>
                <div style={{ position: "relative" }}>
                  <Phone size={15} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "#6b7280" }} />
                  <input
                    id="pix-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => { setPhone(formatPhone(e.target.value)); if (phoneError) setPhoneError("") }}
                    placeholder="(11) 99999-9999"
                    style={{
                      width: "100%",
                      paddingLeft: "2.25rem",
                      paddingRight: "1rem",
                      paddingTop: "0.75rem",
                      paddingBottom: "0.75rem",
                      borderRadius: "0.5rem",
                      background: "rgba(255,255,255,0.07)",
                      border: phoneError ? "1px solid #f87171" : "1px solid rgba(255,255,255,0.12)",
                      color: "#fff",
                      fontSize: "0.875rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                {phoneError && <p style={{ color: "#f87171", fontSize: "0.75rem", marginTop: "0.25rem" }}>{phoneError}</p>}
              </div>

              {apiError && (
                <p style={{ color: "#f87171", fontSize: "0.875rem", textAlign: "center", background: "rgba(127,29,29,0.3)", borderRadius: "0.5rem", padding: "0.5rem 0.75rem", marginBottom: "0.75rem" }}>
                  {apiError}
                </p>
              )}

              <button
                id="btn-generate-pix"
                onClick={handleGeneratePix}
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "1rem",
                  borderRadius: "0.75rem",
                  fontWeight: 700,
                  color: "#fff",
                  fontSize: "1rem",
                  border: "none",
                  cursor: loading ? "not-allowed" : "pointer",
                  background: loading ? "rgba(34,197,94,0.4)" : "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
                  boxShadow: loading ? "none" : "0 0 20px rgba(34,197,94,0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  transition: "all 0.2s",
                  marginTop: "0.5rem",
                }}
              >
                {loading ? (
                  <><Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} /> Gerando PIX...</>
                ) : (
                  <><QrCode size={18} /> GERAR PIX AGORA</>
                )}
              </button>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.375rem", marginTop: "0.75rem" }}>
                <ShieldCheck size={13} color="#22c55e" />
                <p style={{ color: "#6b7280", fontSize: "0.72rem" }}>
                  Pagamento 100% seguro • Acesso enviado por e-mail e WhatsApp
                </p>
              </div>
            </div>
          )}

          {/* ── QR CODE ── */}
          {step === "qrcode" && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
              {checkoutUrl ? (
                <>
                  <div
                    style={{
                      width: "100%",
                      textAlign: "center",
                      padding: "0.5rem",
                      borderRadius: "0.5rem",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      background: "rgba(34,197,94,0.1)",
                      border: "1px solid rgba(34,197,94,0.2)",
                      color: "#86efac",
                    }}
                  >
                    Ambiente de Pagamento Seguro
                  </div>
                  <div style={{ width: "100%", height: "450px", borderRadius: "0.75rem", overflow: "hidden", position: "relative", background: "#fff" }}>
                    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 0 }}>
                      <Loader2 size={36} color="#9ca3af" style={{ animation: "spin 1s linear infinite" }} />
                    </div>
                    <iframe 
                      src={checkoutUrl} 
                      style={{ width: "100%", height: "100%", border: "none", position: "relative", zIndex: 1 }} 
                      title="Checkout PIX"
                    />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#6b7280", fontSize: "0.75rem", marginTop: "0.5rem" }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 1.5s infinite" }} />
                    Aguardando confirmação do pagamento...
                  </div>
                </>
              ) : (
                <>
                  <div
                    style={{
                      width: "100%",
                      textAlign: "center",
                      padding: "0.5rem",
                      borderRadius: "0.5rem",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      background: timeLeft < 300 ? "rgba(239,68,68,0.15)" : "rgba(34,197,94,0.1)",
                      border: timeLeft < 300 ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(34,197,94,0.2)",
                      color: timeLeft < 300 ? "#f87171" : "#86efac",
                    }}
                  >
                    ⏱ PIX expira em <span style={{ fontFamily: "monospace" }}>{formatTime(timeLeft)}</span>
                  </div>

                  <p style={{ color: "#d1d5db", fontSize: "0.875rem", textAlign: "center", margin: 0 }}>
                    Abra seu banco, escaneie o QR Code e efetue o pagamento.
                  </p>

                  {brCodeBase64 ? (
                    <div style={{ padding: "0.75rem", background: "#fff", borderRadius: "0.75rem" }}>
                      <img
                        src={brCodeBase64}
                        alt="QR Code PIX"
                        width={220}
                        height={220}
                        style={{ display: "block", imageRendering: "pixelated" }}
                      />
                    </div>
                  ) : (
                    <div style={{ width: 220, height: 220, background: "#fff", borderRadius: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Loader2 size={36} color="#9ca3af" style={{ animation: "spin 1s linear infinite" }} />
                    </div>
                  )}

                  <div style={{ width: "100%" }}>
                    <p style={{ color: "#9ca3af", fontSize: "0.75rem", textAlign: "center", marginBottom: "0.5rem" }}>
                      Ou copie o código Copia e Cola:
                    </p>
                    <button
                      id="btn-copy-pix"
                      onClick={handleCopy}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.75rem 1rem",
                        borderRadius: "0.75rem",
                        fontSize: "0.7rem",
                        fontFamily: "monospace",
                        border: copied ? "1px solid rgba(34,197,94,0.5)" : "1px solid rgba(255,255,255,0.1)",
                        background: copied ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.06)",
                        color: copied ? "#86efac" : "#d1d5db",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        boxSizing: "border-box",
                      }}
                    >
                      {copied
                        ? <CheckCircle2 size={15} color="#4ade80" style={{ flexShrink: 0 }} />
                        : <Copy size={15} color="#9ca3af" style={{ flexShrink: 0 }} />}
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {copied ? "Código copiado!" : brCode}
                      </span>
                    </button>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#6b7280", fontSize: "0.75rem" }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 1.5s infinite" }} />
                    Aguardando confirmação do pagamento...
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── SUCCESS ── */}
          {step === "success" && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "1rem", padding: "0.5rem 0" }}>
              <div style={{
                width: 80, height: 80, borderRadius: "50%",
                background: "linear-gradient(135deg, #15803d, #22c55e)",
                boxShadow: "0 0 30px rgba(34,197,94,0.5)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <PartyPopper size={36} color="#fff" />
              </div>

              <div>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.5rem", margin: "0 0 0.25rem" }}>
                  Pagamento Confirmado! 🎉
                </h3>
                <p style={{ color: "#4ade80", fontWeight: 600, fontSize: "1.1rem", margin: 0 }}>
                  Bem-vindo ao Dotado Máximo!
                </p>
              </div>

              <div style={{
                width: "100%", borderRadius: "0.75rem", padding: "1rem",
                background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.25)",
                textAlign: "left", boxSizing: "border-box",
              }}>
                {[
                  `Seu acesso foi enviado para ${email}`,
                  `Instruções enviadas no seu WhatsApp ${phone}`,
                  "Acesse a área de membros com o login que chegou no seu e-mail.",
                ].map((txt, i) => (
                  <p key={i} style={{ color: "#e5e7eb", fontSize: "0.875rem", display: "flex", gap: "0.5rem", margin: i === 0 ? 0 : "0.5rem 0 0" }}>
                    <CheckCircle2 size={16} color="#4ade80" style={{ flexShrink: 0, marginTop: 2 }} />
                    {txt}
                  </p>
                ))}
              </div>

              <p style={{ color: "#6b7280", fontSize: "0.72rem" }}>
                Não recebeu? Verifique o spam ou fale conosco:{" "}
                <a href="mailto:contato@dotadomaximo.com.br" style={{ color: "#60a5fa" }}>
                  contato@dotadomaximo.com.br
                </a>
              </p>

              <button
                onClick={onClose}
                style={{
                  width: "100%", padding: "0.875rem", borderRadius: "0.75rem",
                  fontWeight: 700, color: "#fff", fontSize: "1rem", border: "none",
                  cursor: "pointer", background: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
                }}
              >
                Fechar
              </button>
            </div>
          )}
        </div>

        <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        `}</style>
      </div>
    </div>
  )
}

export function PixModal(props: PixModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Portal garante que o modal seja renderizado direto no body,
  // evitando que transforms/overflow de elementos pai quebrem o position:fixed
  return createPortal(<PixModalContent {...props} />, document.body)
}
