import { useRef, useState } from 'react'
import data from '@/../product-clinic/sections/nymos-brain/data.json'
import type { Mensagem, Modo, NymosBrainData } from '@/../product-clinic/sections/nymos-brain/types'
import { MobileFrame } from '@/components/MobileFrame'
import { BrainApp } from './components'

// Preview-only: Nymos "runs" the request for ~1s and answers from `roteiros`.
// In voice mode, releasing the mic speaks the next suggestion so the flow can be
// clicked through without a real microphone, and the avatar "talks" for a moment.

const base = data as unknown as NymosBrainData
let seq = 0
const uid = () => `m-${++seq}`
const normalizar = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export default function NymosBrainPreview() {
  const [mensagens, setMensagens] = useState<Mensagem[]>([])
  const [modo, setModo] = useState<Modo>('chat')
  const [pensando, setPensando] = useState(false)
  const [ouvindo, setOuvindo] = useState(false)
  const [falando, setFalando] = useState(false)
  const [legendas, setLegendas] = useState(true)
  const [toast, setToast] = useState<string | null>(null)
  const falas = useRef(0)
  const falaTimer = useRef<number | undefined>(undefined)

  const enviar = (texto: string, porVoz = false) => {
    if (pensando) return
    setMensagens((l) => [...l, { id: uid(), autor: 'usuario', texto, porVoz }])
    setPensando(true)
    const t = normalizar(texto)
    const r = base.roteiros.find((x) => x.palavras.every((w) => t.includes(normalizar(w))))
    window.setTimeout(() => {
      setMensagens((l) => [
        ...l,
        r
          ? { id: uid(), autor: 'brain', texto: r.texto, fonte: r.fonte, cartao: r.cartao && structuredClone(r.cartao) }
          : { id: uid(), autor: 'brain', texto: base.fallback },
      ])
      setPensando(false)
      setFalando(true)
      window.clearTimeout(falaTimer.current)
      falaTimer.current = window.setTimeout(() => setFalando(false), 2600)
    }, 1100)
  }

  const resolver = (id: string, confirmar: boolean) =>
    setMensagens((l) => {
      const alvo = l.find((m) => m.id === id)
      if (alvo?.cartao?.tipo !== 'acao' || alvo.cartao.status !== 'pendente') return l
      const feito = alvo.cartao.feito
      const atualizadas = l.map((m) =>
        m.id === id && m.cartao?.tipo === 'acao' ? { ...m, cartao: { ...m.cartao, status: confirmar ? ('feita' as const) : ('cancelada' as const) } } : m,
      )
      return confirmar ? [...atualizadas, { id: uid(), autor: 'brain' as const, texto: feito }] : atualizadas
    })

  return (
    <MobileFrame showHeader={false} showTabBar={false} showNymosFab={false} paletaAtual>
      <div className="relative h-full">
        <BrainApp
          usuario={base.usuario}
          saudacao={base.saudacao}
          sugestoes={base.sugestoes}
          mensagens={mensagens}
          modo={modo}
          pensando={pensando}
          ouvindo={ouvindo}
          falando={falando}
          legendas={legendas}
          onEnviar={enviar}
          onAbrirVoz={() => {
            setModo('voz')
            setOuvindo(true)
          }}
          onFecharVoz={() => {
            setModo('chat')
            setOuvindo(false)
          }}
          onAlternarMic={() => {
            if (ouvindo) {
              setOuvindo(false)
              enviar(base.sugestoes[falas.current++ % base.sugestoes.length], true)
            } else setOuvindo(true)
          }}
          onAlternarLegendas={() => setLegendas((v) => !v)}
          onConfirmar={(id) => resolver(id, true)}
          onCancelar={(id) => resolver(id, false)}
          onAnexar={() => {
            setToast('No app, anexaria foto, PDF ou exame')
            window.setTimeout(() => setToast(null), 2400)
          }}
        />
        {toast && (
          <div className="pointer-events-none absolute bottom-28 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-50 px-4 py-2 text-sm text-[#0A0E0D] shadow-lg">
            {toast}
          </div>
        )}
      </div>
    </MobileFrame>
  )
}
