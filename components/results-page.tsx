"use client"

import { useState, useEffect } from "react"
import { ArrowRight, Lock, RotateCcw, Medal, CheckCircle2, ChevronDown, Clock } from "lucide-react"
import type { UserAnswers } from "@/app/page"
import { PixModal } from "@/components/pix-modal"

interface ResultsPageProps {
  selectedOffer: string
  testosteroneLevel: number
  userAnswers: UserAnswers
}

const offerData: Record<
  string,
  { increase: number; price: string; originalPrice: string; protocolName: string; cmGain: string }
> = {
  "https://pay.wiapy.com/3DLET2_rC5": {
    increase: 130,
    price: "R$ 14,90",
    originalPrice: "R$ 37,25",
    protocolName: "130%",
    cmGain: "3,1",
  },
  "https://pay.wiapy.com/W4P6mi6Aye": {
    increase: 250,
    price: "R$ 14,90",
    originalPrice: "R$ 37,25",
    protocolName: "250%",
    cmGain: "4,5",
  },
  "https://pay.wiapy.com/nyh0tJhU1T": {
    increase: 370,
    price: "R$ 14,90",
    originalPrice: "R$ 37,25",
    protocolName: "370%",
    cmGain: "6,2",
  },
  "https://pay.wiapy.com/yu7fZsN00_": {
    increase: 500,
    price: "R$ 14,90",
    originalPrice: "R$ 37,25",
    protocolName: "500%",
    cmGain: "7,4",
  },
}

export function ResultsPage({ selectedOffer, testosteroneLevel, userAnswers }: ResultsPageProps) {
  const [expandedAccordion, setExpandedAccordion] = useState<number | null>(null)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [animated, setAnimated] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15 * 60) // 15 minutos em segundos
  const [pixModalOpen, setPixModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<{ type: "basic" | "lifetime"; label: string; price: string } | null>(null)

  const openPixModal = (type: "basic" | "lifetime") => {
    setSelectedPlan(
      type === "basic"
        ? { type: "basic", label: "Plano Básico", price: "R$9,90" }
        : { type: "lifetime", label: "Acesso Vitalício + 6 Bônus", price: "R$15,90" }
    )
    setPixModalOpen(true)
  }

  const data = offerData[selectedOffer]
  const newPotential = testosteroneLevel + data.increase
  const currentCm = userAnswers[2]?.value || "N/A" // Atualizado índice para nova ordem
  const totalCm = (Number.parseFloat(currentCm.replace(",", ".")) + Number.parseFloat(data.cmGain.replace(",", ".")))
    .toFixed(1)
    .replace(".", ",")

  const currentLevelWidth = (testosteroneLevel / 100) * 100
  const potentialIncreaseWidth = (data.increase / 100) * 100

  useEffect(() => {
    setTimeout(() => setAnimated(true), 100)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const benefits = [
    {
      title: "Libido Explosiva",
      description: "Sinta como seu desejo sexual atinge novos patamares, reavivando a paixão em sua vida.",
    },
    {
      title: "Ereções de Aço",
      description: "Consiga ereções mais firmes, potentes e duradouras para um desempenho inesquecível.",
    },
    {
      title: "Energia Ilimitada",
      description: "Acorde renovado e com energia para enfrentar qualquer desafio, do trabalho ao treino.",
    },
    {
      title: "Corpo Mais Forte",
      description: "Facilite o aumento de massa muscular e a queima de gordura, esculpindo um físico mais masculino.",
    },
    {
      title: "Confiança Inabalável",
      description: "Melhore seu humor, foco e autoconfiança, projetando uma imagem de poder.",
    },
    {
      title: "Sono Restaurador",
      description: "Desfrute de noites de sono profundo que otimizam sua recuperação hormonal e física.",
    },
  ]

  const guarantees = [
    {
      icon: Lock,
      title: "Site Seguro",
      description:
        "Sua privacidade e seus dados são protegidos com a mais avançada tecnologia de criptografia. Você **pode ver** o cadeado na barra de endereços, **sentir** a tranquilidade de que sua informação está segura e **ouvir** a promessa de confidencialidade.",
    },
    {
      icon: RotateCcw,
      title: "Garantia de 7 Dias",
      description:
        "**Sinta** a liberdade de testar o Dotado Máximo por 7 dias. Se **não sentir** a transformação, devolveremos 100% do seu investimento. Você **pode ver** nossa política clara e **sentir** a segurança.",
    },
    {
      icon: Medal,
      title: "Satisfação Garantida",
      description:
        "Milhares de homens já **sentiram** a diferença, **viram** seus corpos se transformarem e **ouviram** os elogios. Nós **garantimos** que você também **sentirá** essa mudança.",
    },
  ]

  const testimonials = [
    {
      text: "Eu estava cético no início, mas a primeira coisa que notei foi um aumento de energia. Meu desejo sexual aumentou e agora tenho a aparência e me sinto com esse protocolo vale mais que qualquer remédio.",
      author: "Ricardo L, 34 anos, São Paulo",
    },
    {
      text: "Sinceramente, alguém está fazendo isso e está bem. Bem explicado, tudo de forma clara e sem enrolação. Só queria ter encontrado isso antes.",
      author: "Leonardo A., 47 anos, Rio de Janeiro",
    },
    {
      text: "Desejo e autoconfiança entraram em minha vida. Eles explicam tudo de forma clara e sem enrolação. Só queria ter encontrado isso antes.",
      author: "Pedro V., 23 anos, Belo Horizonte",
    },
  ]

  const beforeAfterMetrics = [
    { label: "Equilíbrio Hormonal", before: 35, after: 85 },
    { label: "Controle Ejaculatório", before: 20, after: 95 },
    { label: "Sensibilidade Sexual", before: 25, after: 90 },
    { label: "Tranquilidade Psicológica", before: 15, after: 100 },
    { label: "Nível de Autoestima", before: 20, after: 100 },
  ]

  const faqs = [
    {
      question: "Como funciona o método?",
      answer:
        "O método Dotado Máximo é um método 100% natural e seguro, onde são ensinadas técnicas e exercícios exclusivos para crescer e engrossar o pênis, bem como dicas e táticas para controlar a ejaculação e melhorar as ereções. Você deverá praticar as técnicas por uns 10 minutinhos por dia, podendo ser no horário do banho. Os primeiros resultados já podem ser notados já na segunda semana de prática. Os resultados podem chegar em até 6CM.",
    },
    {
      question: "Isso funcionará para mim?",
      answer:
        "Nossa taxa de sucesso é de 98%. Nossos clientes ficam muito satisfeitos com os resultados que obtêm. Nós temos total convicção que se você praticar os exercícios corretamente, também obterá resultados satisfatórios. E ainda oferecemos garantia de 30 dias. Caso não obter resultados satisfatórios devolvemos seu dinheiro, sem perguntas.",
    },
    {
      question: "Essas técnicas são seguras?",
      answer:
        "Sim, elas são apoiadas e endossadas pela comunidade médica, isso porque o processo não é dolorido, não causa complicações futuras e são muito efetivas para o aumento peniano, embora muito desconhecidas pela maioria das pessoas, elas vem sendo a melhor forma para aumentar o tamanho e a grossura do pênis.",
    },
    {
      question: "Existe algum tipo de garantia?",
      answer:
        "Sim, o tempo mínimo para se obter resultados é de 2 semanas, caso não perceba nenhuma evolução nesse período é só solicitar o reembolso. Você receberá no seu email um login e senha para logar na plataforma monetizze, e é lá que terá a opção de solicitar o reembolso.",
    },
    {
      question: "Quando vou começar a ver os resultados?",
      answer: "Os primeiros resultados podem ser notados já na segunda semana de prática.",
    },
    {
      question: "Terei que comprar algo?",
      answer:
        "Não, você não precisará comprar nenhum aparelho ou remédio. Os exercícios são simples de praticar, não causam dor e o processo é bem rápido, você levará apenas 10 minutinhos para praticar.",
    },
    {
      question: "Vocês têm algum tipo de linha de apoio, se eu precisar de ajuda?",
      answer:
        "Sim, oferecemos suporte no whatsapp e e-mail. Nós responderemos às suas perguntas o mais rápido possível. Qualquer dúvida que você tiver pode chamar no whatsapp que te ajudaremos.",
    },
    {
      question: "Alguma coisa será enviada para minha casa?",
      answer:
        "Não, você receberá todo material para acessar pelo seu celular ou computador. Nós respeitamos sua privacidade, você vai querer que o nosso treinamento seja um pequeno segredo, então o extrato do seu cartão de crédito será simplesmente cobrado como 'MonetizeDM' pela sua privacidade.",
    },
    {
      question: "O meu acesso ao treinamento será vitalício?",
      answer:
        "Sim, você terá uma conta exclusiva para logar na nossa área de membros. E esse acesso sempre está disponível para você. Você pagará pelo método somente 1x.",
    },
    {
      question: "Funciona com todos os homens?",
      answer: "Na maioria das vezes, sim. Entre em contato conosco pelo suporte para avaliarmos a sua situação.",
    },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center py-8 px-4">
      <div className="w-full max-w-3xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Seu resultado <span className="text-red-500">personalizado</span>
        </h1>
        <p className="text-gray-400 mb-8">Com base em sua análise, descobrimos seu potencial de otimização hormonal.</p>

        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-4 mb-8 border-2 border-red-500 shadow-lg animate-pulse">
          <div className="flex items-center justify-center gap-3">
            <Clock className="text-white" size={24} />
            <div className="text-white">
              <p className="text-sm font-semibold">OFERTA EXPIRA EM:</p>
              <p className="text-3xl font-bold">{formatTime(timeLeft)}</p>
            </div>
          </div>
          <p className="text-white text-xs mt-2">Bônus gratuitos e preço promocional disponíveis apenas agora!</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-xl mb-6">
          <h2 className="text-xl font-bold text-white mb-4">
            Você pode aumentar sua testosterona em até <span className="text-red-500">{data.increase} %</span>
          </h2>
          <p className="text-gray-400 mb-6">
            Seus níveis hormonais têm o potencial de serem otimizados em apenas 30 dias.
          </p>

          <div className="flex items-center justify-around gap-4 mb-6">
            <div className="text-center p-4 rounded-lg bg-gray-800 w-1/3">
              <div className="text-gray-400 text-sm">Nível atual</div>
              <div className="text-white text-3xl font-bold">{testosteroneLevel} %</div>
            </div>
            <ArrowRight className="text-red-500" />
            <div className="text-center p-4 rounded-lg bg-red-600 w-1/3">
              <div className="text-white text-sm">Seu potencial máximo</div>
              <div className="text-white text-3xl font-bold">{newPotential} %</div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 rounded-2xl mb-6 relative flex items-center h-24 w-full overflow-hidden shadow-2xl border border-gray-700">
          <div
            className={`bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 h-full flex items-center justify-center transition-all duration-1000 ease-out relative ${
              animated ? "" : "w-0"
            }`}
            style={{ width: animated ? `${currentLevelWidth}%` : "0%" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <span className="text-2xl font-bold text-white relative z-10 drop-shadow-lg">{testosteroneLevel}%</span>
          </div>
          <div
            className={`bg-gradient-to-r from-red-600 via-red-500 to-red-600 h-full flex items-center justify-center transition-all duration-1000 delay-500 ease-out relative ${
              animated ? "" : "w-0"
            }`}
            style={{ width: animated ? `${potentialIncreaseWidth}%` : "0%" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-white/10" />
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <span className="text-2xl font-bold text-white relative z-10 drop-shadow-lg">{newPotential}%</span>
          </div>
          <div
            className="absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br from-white to-gray-200 rounded-full flex items-center justify-center shadow-2xl transition-all duration-1000 border-4 border-red-500"
            style={{ left: animated ? `calc(${currentLevelWidth}% - 24px)` : "calc(50% - 24px)" }}
          >
            <ArrowRight className="text-red-600" strokeWidth={3} size={24} />
          </div>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-xl mb-6">
          <h3 className="text-xl font-bold text-left text-white mb-4">Resumo da sua análise:</h3>
          <table className="w-full text-left">
            <tbody>
              <tr className="border-b border-gray-700">
                <td className="py-3 text-gray-300">Nível atual de testosterona:</td>
                <td className="py-3 font-semibold text-white text-right">{testosteroneLevel}%</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-3 text-gray-300">Aumento desejado:</td>
                <td className="py-3 font-semibold text-green-400 text-right">+{data.increase}%</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-3 text-gray-300">Tamanho Atual:</td>
                <td className="py-3 font-semibold text-white text-right">{currentCm} cm</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-3 text-gray-300">Ganho Potencial:</td>
                <td className="py-3 font-semibold text-green-400 text-right">+{data.cmGain} cm</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-3 text-gray-300 font-semibold">Nível total objetivo:</td>
                <td className="py-3 font-semibold text-white text-lg text-right">{newPotential}%</td>
              </tr>
              <tr>
                <td className="py-3 text-gray-300 font-semibold">Nível CM total:</td>
                <td className="py-3 font-semibold text-white text-lg text-right">{totalCm} cm</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8 bg-gradient-to-br from-red-900/20 to-red-950/30 border border-red-500/30 rounded-xl p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-red-500/20 rounded-full p-6 border-2 border-red-500 w-32 h-32 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-red-500">{testosteroneLevel}%</div>
                <div className="text-xs text-red-400 mt-1">Nível Atual</div>
              </div>
            </div>
          </div>

          <p className="text-lg text-gray-300 mb-4 leading-relaxed">
            Pelas suas respostas, ficou claro:{" "}
            <span className="font-bold text-red-400">
              seus níveis de energia masculina estão MUITO abaixo do ideal.
            </span>
          </p>

          <p className="text-lg text-white mb-4 leading-relaxed">
            A boa notícia?{" "}
            <span className="font-bold text-green-400">O aumento que você quer é totalmente possível.</span>
          </p>

          <p className="text-base text-gray-300 leading-relaxed mb-4">
            Com o nosso <span className="font-bold text-green-400">Protocolo Digital Avançado</span>, você consegue
            elevar seus níveis naturais de vitalidade, força e dominância — ao ponto de sentir mais disposição,
            desempenho e até acelerar o crescimento de barba e altura.
          </p>

          <div className="bg-gray-900/50 rounded-lg p-6 border border-green-500/30">
            <p className="text-white font-semibold text-lg mb-2">
              Por que investir no Protocolo Completo com os 6 Bônus Exclusivos?
            </p>
            <p className="text-gray-300 text-sm">
              Seu nível atual de {testosteroneLevel}% indica que você precisa de um método sistemático e comprovado.
              Nosso protocolo não é apenas um conjunto de exercícios — é uma transformação completa com suporte,
              técnicas avançadas e garantia de resultados. O valor normal seria R$147,00, mas hoje você tem acesso a
              tudo por apenas R$15,90 com garantia total de 30 dias.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 text-center leading-tight">
            Saiba como homens estão obtendo um <span className="text-red-500">PÊNIS MAIOR</span> e mais grosso de forma
            100% natural e segura
          </h3>
          <p className="text-gray-400 text-sm mb-6 text-center">Assista o vídeo e confira ↓</p>
          <div className="aspect-video w-full mb-4">
            <iframe
              src="https://player.vimeo.com/video/1140151218?badge=0&autopause=0&player_id=0&app_id=58479"
              className="w-full h-full rounded-lg"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
              title="Dotado Máximo - Vídeo Explicativo"
              loading="lazy"
            />
          </div>
          <p className="text-center text-white font-semibold text-lg">
            Resultados a partir da segunda semana de prática! 100% Garantido.
          </p>
        </div>

        <div className="mb-12 bg-gradient-to-br from-green-900/20 to-black/80 border-2 border-green-500 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">🛡️ Sua Compra Está 100% Protegida</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-900 rounded-lg p-6 border border-green-500/50">
              <h4 className="text-xl font-bold text-green-400 mb-3">✓ Garantia de 30 Dias</h4>
              <p className="text-gray-300 text-sm">
                Teste o método por 30 dias completos. Se não ver resultados ou não ficar satisfeito, devolvemos 100% do
                seu investimento. Sem perguntas, sem burocracias.
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-green-500/50">
              <h4 className="text-xl font-bold text-green-400 mb-3">✓ Garantia de 7 Dias</h4>
              <p className="text-gray-300 text-sm">
                Não gostou? Nos primeiros 7 dias, você pode solicitar reembolso imediato e total. Seu risco é ZERO.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-8 text-left">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Desbloqueie Sua Melhor Versão com o Dotado Máximo:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-800 p-4 rounded-lg flex items-start">
                <CheckCircle2 className="w-6 h-6 text-red-500 mr-3 flex-shrink-0 mt-1" />
                <div>
                  <strong className="text-white">{benefit.title}:</strong> {benefit.description}
                </div>
              </div>
            ))}
            <div className="bg-gray-800 p-4 rounded-lg flex items-start md:col-span-2">
              <CheckCircle2 className="w-6 h-6 text-red-500 mr-3 flex-shrink-0 mt-1" />
              <div>
                <strong className="text-white">Ganho de Tamanho:</strong> A otimização hormonal cria o ambiente ideal
                para que seu corpo atinja seu potencial máximo de crescimento.
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 shadow-xl mb-12">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-red-500 mb-6">Antes</h3>
              <div className="space-y-4">
                {beforeAfterMetrics.map((metric, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center text-sm mb-2">
                      <span className="text-gray-300">{metric.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-red-400">Baixo</span>
                        <span className="text-white font-semibold min-w-[3rem] text-right">{metric.before}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-red-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${metric.before}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-green-500 mb-6">Depois</h3>
              <div className="space-y-4">
                {beforeAfterMetrics.map((metric, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center text-sm mb-2">
                      <span className="text-gray-300">{metric.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-green-400">Alto</span>
                        <span className="text-white font-semibold min-w-[3rem] text-right">{metric.after}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${metric.after}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Reconhecimento internacional</h3>
          <p className="text-gray-300 mb-6 text-center">
            Os exercícios de Kegel e fortalecimento do assoalho pélvico, que fazem parte do Dotado Máximo, são
            reconhecidos por instituições de saúde internacionalmente reconhecidas.
          </p>
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 flex justify-center">
            <img
              src="/images/instituicoes-white-1-281-29.webp"
              alt="Instituições de reconhecimento"
              className="max-w-full h-auto"
            />
          </div>
        </div>

        <div className="mb-12 bg-gradient-to-br from-green-900/20 to-black/80 border border-green-500/30 rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-center mb-4">
            <span className="text-white">Resultados positivos em </span>
            <span className="text-green-400">87%</span>
            <span className="text-white"> dos usuários do método.</span>
          </h3>
          <p className="text-gray-300 text-center mb-8">
            A fórmula desse método revolucionou o sucesso do{" "}
            <span className="text-green-400 font-semibold">Dotado Máximo</span>, em referência a sua origem ancestral
            nas tribos do Congo.
          </p>
          <p className="text-gray-300 text-center mb-8">
            No Brasil, o protocolo é caracterizado sob o nome{" "}
            <span className="text-green-400 font-semibold">Dotado Máximo</span>, mantendo toda a eficácia da técnica
            milenar adaptada para o homem moderno.
          </p>
          <p className="text-gray-300 text-center mb-8">
            Veja alguns usuários que experimentaram e obtiveram diferentes resultados em respeito ao tempo padrão.
          </p>
          <div className="flex justify-center mb-8">
            <a href="https://postimages.org/" target="_blank" rel="noopener noreferrer">
              <img
                src="https://i.postimg.cc/yYRmsD3K/resultado.jpg"
                alt="resultado"
                className="max-w-full h-auto rounded-lg"
              />
            </a>
          </div>
          <p className="text-gray-400 text-center text-sm mb-8">
            Os resultados documentados de tratamento de 4 semanas de Lucas Costinha.
          </p>
          <p className="text-white font-semibold text-center text-xl mb-4">
            Ele aumentou o pênis 8.4 cm sem usar quaisquer bombas ou pesos.
          </p>
          <p className="text-white font-semibold text-center text-xl mb-4">
            O seu pênis está 63% mais grosso e conseguiu ter sexo quatro vezes em uma semana.
          </p>
          <p className="text-white font-semibold text-center text-xl">
            Conseguiu fazer sua parceira gozar três vezes que eles fazem sexo.
          </p>
        </div>

        <div className="mb-12">
          <p className="text-white text-center text-xl mb-6">
            Por conta do trabalho ele não tinha muita vontade de fazer sexo, agora ele diz ter voltado todos os dias.
          </p>
          <p className="text-white text-center text-2xl font-bold mb-8">Você quer ter os mesmos resultados?</p>
        </div>

        <div className="mb-12 bg-gradient-to-br from-green-900/20 to-black/80 border-4 border-green-500 rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-center text-green-400 mb-6">Mais Resultados Comprovados</h3>
          <p className="text-gray-300 text-center mb-8">
            Veja mais evidências documentadas de transformações reais vividas com o Dotado Máximo.
          </p>
          <div className="flex justify-center mb-6">
            <a href="https://postimages.org/" target="_blank" rel="noopener noreferrer">
              <img
                src="https://i.postimg.cc/Qd2dQqX7/resultados(1)(1).jpg"
                alt="resultados(1)(1)"
                className="max-w-full h-auto rounded-lg"
              />
            </a>
          </div>
          <p className="text-gray-400 text-center text-sm">
            Realmente, raios de sucesso das pessoas que seguiram o protocolo completo do Dotado Máximo.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Como ter acesso ao método?</h3>
          <p className="text-gray-300 text-center mb-8">
            O Instituto Duramax disponibilizou o protocolo completo do{" "}
            <span className="text-green-400 font-semibold">Dotado Máximo</span> em formato digital, incluindo:
          </p>
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <ul className="space-y-4 text-left text-gray-300">
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                <span>Técnicas ancestrais africanas passo a passo</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                <span>Vídeos demonstrativos com especialistas</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                <span>Cronograma de 30 dias para resultados máximos</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                <span>Lista de bioativos naturais e onde encontrar</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                <span>Suporte especializado para dúvidas</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-8 bg-gradient-to-br from-blue-900/20 to-black/80 border border-blue-500/50 rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-white mb-4 text-center">O Que Você Está Comprando Hoje:</h3>
          <div className="bg-gray-900 rounded-lg p-6 mb-6">
            <h4 className="text-xl font-bold text-blue-400 mb-4">📦 Protocolo Digital Completo Dotado Máximo</h4>
            <ul className="text-left text-gray-300 space-y-2 text-sm">
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span>Acesso vitalício à área de membros exclusiva</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span>Vídeos passo a passo com técnicas comprovadas</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span>Cronograma de 30 dias para resultados máximos</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span>Suporte especializado via WhatsApp e email</span>
              </li>
            </ul>
          </div>
          <div className="bg-gradient-to-r from-green-900/30 to-green-800/30 rounded-lg p-6 border border-green-500/50">
            <h4 className="text-2xl font-bold text-white mb-3">🎁 Valor Total dos 6 Bônus Exclusivos:</h4>
            <div className="flex justify-center items-center gap-4 mb-3">
              <span className="text-gray-400 line-through text-2xl">R$ 576,00</span>
              <span className="text-green-400 font-bold text-4xl">R$ 0,00</span>
            </div>
            <p className="text-white font-semibold text-lg">
              Todos os bônus 100% GRÁTIS se você garantir seu acesso HOJE!
            </p>
            <p className="text-gray-300 text-sm mt-2">
              (Manual do Cafajeste + Psicologia Reversa + Homem Moderno + Primeiro Encontro + Desejo Feminino + Controle
              Máximo)
            </p>
          </div>
        </div>

        <div className="mb-12">
          <div className="bg-gradient-to-br from-blue-900/20 to-black/80 border border-blue-500/30 rounded-2xl p-8">
            <h4 className="text-2xl font-bold text-white mb-6 text-center">Você irá ganhar 6 bônus</h4>
            <p className="text-gray-300 text-center mb-8">se comprar ainda HOJE</p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                <img
                  src="https://i.postimg.cc/tR2HzzXL/Manual-do-Cafajeste-Malicioso-na-Seducao.png"
                  alt="Manual do Cafajeste Malicioso na Sedução"
                  className="w-full h-48 object-contain"
                  loading="lazy"
                />
                <div className="p-6">
                  <h5 className="text-white font-bold mb-2">Manual do Cafajeste Malicioso na Sedução</h5>
                  <p className="text-red-500 line-through text-lg mb-1">de R$129,00</p>
                  <p className="text-green-400 font-bold text-2xl">por R$0,00</p>
                </div>
              </div>
              <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                <img
                  src="https://i.postimg.cc/ydKzLQgm/Psicologia-Reversa-na-Persuasao-p-Mulheres.png"
                  alt="Psicologia Reversa na Persuasão p/ Mulheres"
                  className="w-full h-48 object-contain"
                  loading="lazy"
                />
                <div className="p-6">
                  <h5 className="text-white font-bold mb-2">Psicologia Reversa na Persuasão p/ Mulheres</h5>
                  <p className="text-red-500 line-through text-lg mb-1">de R$97,00</p>
                  <p className="text-green-400 font-bold text-2xl">por R$0,00</p>
                </div>
              </div>
              <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                <img
                  src="https://i.postimg.cc/D0FybfPr/Manual-do-Homem-Moderno.png"
                  alt="Manual do Homem Moderno"
                  className="w-full h-48 object-contain"
                  loading="lazy"
                />
                <div className="p-6">
                  <h5 className="text-white font-bold mb-2">Manual do Homem Moderno</h5>
                  <p className="text-red-500 line-through text-lg mb-1">de R$69,00</p>
                  <p className="text-green-400 font-bold text-2xl">por R$0,00</p>
                </div>
              </div>
              <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                <img
                  src="https://i.postimg.cc/3R2xR0pc/O-Que-Nao-Fazer-no-Primeiro-Encontro.png"
                  alt="O Que Não Fazer no Primeiro Encontro"
                  className="w-full h-48 object-contain"
                  loading="lazy"
                />
                <div className="p-6">
                  <h5 className="text-white font-bold mb-2">O Que Não Fazer no Primeiro Encontro</h5>
                  <p className="text-red-500 line-through text-lg mb-1">de R$95,00</p>
                  <p className="text-green-400 font-bold text-2xl">por R$0,00</p>
                </div>
              </div>
              <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                <img
                  src="https://i.postimg.cc/8PNj74Zh/Como-Saber-Se-Ela-Sente-Desejo-Por-Mim.png"
                  alt="Como Saber Se Ela Sente Desejo Por Mim"
                  className="w-full h-48 object-contain"
                  loading="lazy"
                />
                <div className="p-6">
                  <h5 className="text-white font-bold mb-2">Como Saber Se Ela Sente Desejo Por Mim</h5>
                  <p className="text-red-500 line-through text-lg mb-1">de R$59,00</p>
                  <p className="text-green-400 font-bold text-2xl">por R$0,00</p>
                </div>
              </div>
              <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                <img
                  src="https://i.postimg.cc/9QxR59tq/Controle-Maximo-Ejaculacao-Precoce.png"
                  alt="Controle Máximo - Ejaculação Precoce"
                  className="w-full h-48 object-contain"
                  loading="lazy"
                />
                <div className="p-6">
                  <h5 className="text-white font-bold mb-2">Controle Máximo - Ejaculação Precoce</h5>
                  <p className="text-red-500 line-through text-lg mb-1">de R$127,00</p>
                  <p className="text-green-400 font-bold text-2xl">por R$0,00</p>
                </div>
              </div>
            </div>

            <h4 className="text-3xl font-bold text-white mb-4 text-center">
              APENAS 36% DOS HOMENS CONSEGUEM FAZER AS MULHERES GOZAREM!
            </h4>
            <p className="text-gray-300 text-center mb-8">
              Sua compra é <span className="text-blue-400 font-semibold">100% segura</span> e discreta!
            </p>
            <p className="text-gray-400 text-center text-sm mb-8">
              Enviamos o acesso ao treinamento para o seu email e WhatsApp imediatamente após a confirmação do
              pagamento. Podendo acessar pelo seu celular ou computador. Rápido, prático e fácil!
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-2xl p-8 text-center">
                <h5 className="text-gray-600 text-sm mb-2">MAIS ESCOLHIDO</h5>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">Plano Básico</h4>
                <div className="mb-6">
                  <p className="text-red-600 text-5xl font-bold mb-2">R$9,90</p>
                  <p className="text-gray-600">Pagamento único</p>
                </div>
                <ul className="text-left text-gray-700 space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Acesso ao protocolo básico</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Técnicas de jelq</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Exercícios de aquecimento</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Garantia de 30 dias</span>
                  </li>
                </ul>
                <button
                  id="btn-plan-basic"
                  type="button"
                  onClick={() => openPixModal("basic")}
                  className="block w-full bg-red-600 text-white font-bold py-4 px-6 rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
                >
                  QUERO ENTRAR — PLANO BÁSICO
                </button>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-center border-2 border-blue-500">
                <h5 className="text-blue-400 text-sm mb-2">PERMANENTEMENTE</h5>
                <h4 className="text-2xl font-bold text-white mb-4">Acesso Vitalício</h4>
                <div className="mb-2">
                  <p className="text-gray-400 line-through text-lg">de R$147,00</p>
                </div>
                <div className="mb-6">
                  <p className="text-red-500 text-5xl font-bold mb-2">R$15,90</p>
                  <p className="text-gray-300">Pagamento único</p>
                  <p className="bg-red-600 text-white text-sm font-bold py-1 px-3 rounded-full inline-block mt-2">
                    Economize R$131,10
                  </p>
                </div>
                <ul className="text-left text-gray-300 space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Tudo do plano básico +</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Protocolo completo avançado</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Técnicas de engrossamento</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span>6 bônus exclusivos</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Suporte prioritário</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Atualizações vitalícias</span>
                  </li>
                </ul>
                <button
                  id="btn-plan-lifetime"
                  type="button"
                  onClick={() => openPixModal("lifetime")}
                  className="block w-full bg-red-600 text-white font-bold py-4 px-6 rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
                >
                  QUERO ENTRAR — ACESSO VITALÍCIO
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Sua Jornada é 100% Segura e Sem Riscos!</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guarantees.map((guarantee, index) => {
              const Icon = guarantee.icon
              return (
                <div
                  key={index}
                  onClick={() => setExpandedAccordion(expandedAccordion === index ? null : index)}
                  className="bg-gradient-to-br from-red-900/10 to-black/80 border border-red-500/30 rounded-2xl p-6 text-center cursor-pointer hover:border-red-500/60 transition-all hover:-translate-y-1"
                >
                  <div className="text-red-500 text-4xl mb-4 flex justify-center">
                    <Icon size={32} />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-3 flex items-center justify-center">
                    {guarantee.title}
                    <ChevronDown
                      className={`ml-2 transition-transform ${expandedAccordion === index ? "rotate-180" : ""}`}
                      size={20}
                    />
                  </h4>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      expandedAccordion === index ? "max-h-[200px]" : "max-h-0"
                    }`}
                  >
                    <p className="text-gray-300 text-sm">{guarantee.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-3xl font-bold text-white mb-4 text-center">
            Milhares de clientes satisfeitos com o método!
          </h3>
          <p className="text-2xl text-white mb-2 text-center">Já transformamos a vida sexual de mais de</p>
          <p className="text-red-500 font-bold text-4xl mb-8 text-center">80 mil homens</p>

          <div className="space-y-8">
            <div>
              <h4 className="text-xl font-bold text-white mb-3">Depoimento Luan</h4>
              <div className="aspect-video w-full">
                <iframe
                  src="https://player.vimeo.com/video/519485244?badge=0&autopause=0&player_id=0&app_id=58479"
                  className="w-full h-full rounded-lg"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  title="Depoimento Luan"
                />
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-3">Depoimento Thiago</h4>
              <div className="aspect-video w-full">
                <iframe
                  src="https://player.vimeo.com/video/709902913?badge=0&autopause=0&player_id=0&app_id=58479"
                  className="w-full h-full rounded-lg"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  title="Depoimento Thiago"
                />
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-3">Depoimento Carlos</h4>
              <div className="aspect-video w-full">
                <iframe
                  src="https://player.vimeo.com/video/519484866?badge=0&autopause=0&player_id=0&app_id=58479"
                  className="w-full h-full rounded-lg"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  title="Depoimento Carlos"
                />
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-3">Depoimento Gabriel</h4>
              <div className="aspect-video w-full">
                <iframe
                  src="https://player.vimeo.com/video/699823785?badge=0&autopause=0&player_id=0&app_id=58479"
                  className="w-full h-full rounded-lg"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  title="Depoimento Gabriel"
                />
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-3">Depoimento Nicolas</h4>
              <div className="aspect-video w-full">
                <iframe
                  src="https://player.vimeo.com/video/519485341?badge=0&autopause=0&player_id=0&app_id=58479"
                  className="w-full h-full rounded-lg"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  title="Depoimento Nicolas"
                />
              </div>
            </div>
          </div>

          <p className="text-gray-300 mt-8 text-center">
            Contribua com nosso método. Envie seu depoimento para:{" "}
            <a href="mailto:contato@dotadomaximo.com.br" className="text-blue-400 hover:underline">
              contato@dotadomaximo.com.br
            </a>
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Perguntas Frequentes</h3>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-800 transition-colors"
                >
                  <h4 className="text-white font-semibold pr-4">{faq.question}</h4>
                  <ChevronDown
                    className={`text-red-500 flex-shrink-0 transition-transform duration-300 ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                    size={24}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedFaq === index ? "max-h-[500px]" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-4 text-gray-300">{faq.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="text-center text-gray-500 text-sm py-8">
          <p>Todos os direitos reservados</p>
        </footer>
      </div>

      {/* PIX Modal */}
      {selectedPlan && (
        <PixModal
          isOpen={pixModalOpen}
          onClose={() => setPixModalOpen(false)}
          planType={selectedPlan.type}
          planLabel={selectedPlan.label}
          planPrice={selectedPlan.price}
        />
      )}
    </div>
  )
}
