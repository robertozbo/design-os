import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Captions, Mic, MicOff, PhoneOff, Plus } from 'lucide-react'
import type { Mensagem, NymosBrainProps } from '@/../product-clinic/sections/nymos-brain/types'
import { CartaoView } from './Blocks'
import { NymosAvatar } from './NymosAvatar'

function Pensando() {
  return (
    <div className="flex w-fit items-center gap-1.5 rounded-full border border-[#2A3130] bg-[#111615] px-4 py-3">
      {[0, 150, 300].map((d) => (
        <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-emerald-400/80" style={{ animationDelay: `${d}ms` }} />
      ))}
    </div>
  )
}

function Bolha({ m, onConfirmar, onCancelar }: { m: Mensagem; onConfirmar?: (id: string) => void; onCancelar?: (id: string) => void }) {
  if (m.autor === 'usuario')
    return (
      <div className="flex justify-end">
        <p className="max-w-[80%] rounded-3xl rounded-br-lg bg-emerald-500 px-4 py-2.5 text-[15px] font-medium text-[#0E1A17]">
          {m.porVoz && <Mic className="mr-1.5 inline h-3.5 w-3.5 -translate-y-px" />}
          {m.texto}
        </p>
      </div>
    )
  return (
    <div className="flex flex-col items-start gap-2">
      <p className="max-w-[88%] rounded-3xl rounded-bl-lg bg-[#1B2120] px-4 py-2.5 text-[15px] text-slate-100">{m.texto}</p>
      {m.cartao && <CartaoView cartao={m.cartao} onConfirmar={() => onConfirmar?.(m.id)} onCancelar={() => onCancelar?.(m.id)} />}
      {m.fonte && <p className="pl-2 text-[11px] text-slate-500">Consultou {m.fonte}</p>}
    </div>
  )
}

export function BrainApp({
  usuario,
  saudacao,
  sugestoes,
  mensagens,
  modo,
  pensando,
  ouvindo,
  falando,
  legendas,
  onEnviar,
  onAbrirVoz,
  onFecharVoz,
  onAlternarMic,
  onAlternarLegendas,
  onConfirmar,
  onCancelar,
  onAnexar,
}: NymosBrainProps) {
  const [texto, setTexto] = useState('')
  const fimRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fimRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [mensagens.length, pensando])

  const enviar = () => {
    const v = texto.trim()
    if (!v || pensando) return
    onEnviar?.(v)
    setTexto('')
  }

  const ultimaFala = [...mensagens].reverse().find((m) => m.autor === 'usuario')
  const ultimaResposta = [...mensagens].reverse().find((m) => m.autor === 'brain')
  const estado = ouvindo ? 'ouvindo' : pensando ? 'pensando' : falando ? 'falando' : 'parado'

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0A0E0D] text-slate-50">
      {/* Header — Nymos's face, like Muse */}
      <header className="flex shrink-0 flex-col items-center pb-2 pt-2">
        <NymosAvatar size={mensagens.length ? 52 : 64} estado={estado} />
        <span className="-mt-1 rounded-full border border-[#2A3130] bg-[#1B2120] px-3 py-0.5 text-[13px] font-semibold">Nymos</span>
      </header>

      {/* Conversation */}
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 pb-3">
        {mensagens.length === 0 ? (
          <div className="flex min-h-full flex-col justify-end gap-5 pb-2">
            <p className="whitespace-pre-line text-center text-[26px] font-semibold leading-tight tracking-tight">{saudacao}</p>
            <div className="flex flex-col gap-2">
              {sugestoes.map((s) => (
                <button
                  key={s}
                  onClick={() => onEnviar?.(s)}
                  className="rounded-2xl border border-[#2A3130] bg-[#111615] px-4 py-3 text-left text-[14px] text-slate-200 active:scale-[.98] active:border-emerald-500/60"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 pt-2">
            {mensagens.map((m) => (
              <Bolha key={m.id} m={m} onConfirmar={onConfirmar} onCancelar={onCancelar} />
            ))}
            {pensando && <Pensando />}
            <div ref={fimRef} />
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="shrink-0 px-3 pb-7">
        <div className="flex items-center gap-1 rounded-full border border-[#2A3130] bg-[#111615] py-1.5 pl-2 pr-1.5">
          <button onClick={onAnexar} aria-label="Anexar" className="rounded-full p-2 text-slate-300 active:bg-[#1B2120]">
            <Plus className="h-5 w-5" />
          </button>
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && enviar()}
            placeholder="Peça ao Nymos"
            className="min-w-0 flex-1 bg-transparent px-1 text-[15px] text-slate-50 placeholder:text-slate-500 focus:outline-none"
          />
          {texto.trim() ? (
            <button onClick={enviar} aria-label="Enviar" className="rounded-full bg-emerald-500 p-2.5 text-[#0E1A17] active:scale-95">
              <ArrowUp className="h-5 w-5" />
            </button>
          ) : (
            <button onClick={onAbrirVoz} aria-label="Falar com o Nymos" className="rounded-full bg-emerald-500 p-2.5 text-[#0E1A17] active:scale-95">
              <Mic className="h-5 w-5" />
            </button>
          )}
        </div>
        <p className="mt-2 text-center text-[11px] text-slate-500">
          {usuario.nome}, o Nymos só salva ou envia algo depois do seu ok.
        </p>
      </div>

      {/* Voice mode — a call with Nymos */}
      {modo === 'voz' && (
        <div className="absolute inset-0 z-20 flex flex-col bg-[#0A0E0D]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-emerald-900/40 to-transparent" />

          <div className="absolute right-3 top-2 z-10 flex flex-col gap-1 rounded-full border border-[#2A3130] bg-[#111615] p-1.5">
            <button onClick={onFecharVoz} aria-label="Encerrar" className="rounded-full p-2.5 text-rose-400 active:bg-rose-500/10">
              <PhoneOff className="h-5 w-5" />
            </button>
            <button
              onClick={onAlternarMic}
              aria-label={ouvindo ? 'Parar de ouvir' : 'Falar'}
              className={`rounded-full p-2.5 ${ouvindo ? 'bg-emerald-500 text-[#0E1A17]' : 'text-slate-300'}`}
            >
              {ouvindo ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
            </button>
            <button
              onClick={onAlternarLegendas}
              aria-label="Legendas"
              className={`rounded-full p-2.5 ${legendas ? 'bg-slate-50 text-[#0A0E0D]' : 'text-slate-300'}`}
            >
              <Captions className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 flex-col items-center justify-center gap-3 px-6">
            <NymosAvatar size={190} estado={estado} />
            <p className="text-sm font-medium text-slate-400">
              {ouvindo ? 'Ouvindo…' : pensando ? 'Fazendo…' : falando ? 'Falando…' : 'Toque no microfone e fale'}
            </p>
          </div>

          <div className="no-scrollbar relative flex max-h-[55%] flex-col gap-3 overflow-y-auto px-4 pb-8">
            {legendas && ultimaFala?.porVoz && (
              <p className="self-end rounded-3xl rounded-br-lg bg-emerald-500 px-4 py-2.5 text-[15px] font-medium text-[#0E1A17]">{ultimaFala.texto}</p>
            )}
            {!pensando && ultimaResposta && ultimaFala?.porVoz && (
              <>
                {legendas && <p className="rounded-3xl rounded-bl-lg bg-[#1B2120] px-4 py-2.5 text-[15px] text-slate-100">{ultimaResposta.texto}</p>}
                {ultimaResposta.cartao && (
                  <CartaoView
                    cartao={ultimaResposta.cartao}
                    onConfirmar={() => onConfirmar?.(ultimaResposta.id)}
                    onCancelar={() => onCancelar?.(ultimaResposta.id)}
                  />
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
