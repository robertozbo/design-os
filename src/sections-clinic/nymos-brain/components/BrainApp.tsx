import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Captions, Mic, MicOff, PhoneOff, Plus } from 'lucide-react'
import type { Mensagem, NymosBrainProps } from '@/../product-clinic/sections/nymos-brain/types'
import { CartaoView } from './Blocks'

/** Brain's face: a soft teal→violet orb that breathes while listening or thinking. */
function Orb({ size, vivo = false }: { size: number; vivo?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 rounded-full bg-gradient-to-br from-teal-300 via-teal-500 to-violet-500 transition-transform duration-500 ${
        vivo ? 'animate-pulse' : ''
      }`}
      style={{ width: size, height: size, boxShadow: `0 ${size / 6}px ${size / 2}px -${size / 6}px rgba(20,184,166,.55)` }}
    >
      <span className="absolute left-[22%] top-[18%] h-[30%] w-[30%] rounded-full bg-white/45 blur-[3px]" />
    </span>
  )
}

function Pensando() {
  return (
    <div className="flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-900 dark:ring-slate-800">
      {[0, 150, 300].map((d) => (
        <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />
      ))}
    </div>
  )
}

function Bolha({ m, onConfirmar, onCancelar }: { m: Mensagem; onConfirmar?: (id: string) => void; onCancelar?: (id: string) => void }) {
  if (m.autor === 'usuario')
    return (
      <div className="flex justify-end">
        <p className="max-w-[80%] rounded-3xl rounded-br-lg bg-teal-100 px-4 py-2.5 text-[15px] text-slate-900 dark:bg-teal-900/60 dark:text-teal-50">
          {m.porVoz && <Mic className="mr-1.5 inline h-3.5 w-3.5 -translate-y-px text-teal-700 dark:text-teal-300" />}
          {m.texto}
        </p>
      </div>
    )
  return (
    <div className="flex flex-col items-start gap-2">
      <p className="max-w-[88%] rounded-3xl rounded-bl-lg bg-white px-4 py-2.5 text-[15px] text-slate-800 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800">
        {m.texto}
      </p>
      {m.cartao && <CartaoView cartao={m.cartao} onConfirmar={() => onConfirmar?.(m.id)} onCancelar={() => onCancelar?.(m.id)} />}
      {m.fonte && <p className="pl-2 text-[11px] text-slate-400">Consultou {m.fonte}</p>}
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

  return (
    <div className="flex h-full justify-center bg-slate-100 dark:bg-slate-950">
      <div className="relative flex h-full w-full max-w-md flex-col overflow-hidden bg-slate-50 dark:bg-slate-950 sm:border-x sm:border-slate-200 dark:sm:border-slate-800">
        {/* Header — Brain's face, like Muse */}
        <header className="flex shrink-0 flex-col items-center gap-1 pb-3 pt-5">
          <Orb size={44} vivo={pensando} />
          <span className="rounded-full bg-white px-3 py-0.5 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-900 dark:text-slate-50 dark:ring-slate-800">
            Brain
          </span>
        </header>

        {/* Conversation */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
          {mensagens.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
              <p className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">{saudacao}</p>
              <div className="flex w-full flex-col gap-2">
                {sugestoes.map((s) => (
                  <button
                    key={s}
                    onClick={() => onEnviar?.(s)}
                    className="rounded-2xl bg-white px-4 py-3 text-left text-sm text-slate-700 shadow-sm ring-1 ring-slate-200/70 hover:ring-teal-400 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800"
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
        <div className="shrink-0 px-3 pb-4">
          <div className="flex items-center gap-1 rounded-full bg-white py-1.5 pl-2 pr-1.5 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.25)] ring-1 ring-slate-200/70 dark:bg-slate-900 dark:ring-slate-800">
            <button onClick={onAnexar} aria-label="Anexar" className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
              <Plus className="h-5 w-5" />
            </button>
            <input
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && enviar()}
              placeholder={`Peça ao Brain, ${usuario.nome}`}
              className="min-w-0 flex-1 bg-transparent px-1 text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-50"
            />
            {texto.trim() ? (
              <button onClick={enviar} aria-label="Enviar" className="rounded-full bg-teal-600 p-2.5 text-white hover:bg-teal-700">
                <ArrowUp className="h-5 w-5" />
              </button>
            ) : (
              <button onClick={onAbrirVoz} aria-label="Falar com o Brain" className="rounded-full bg-teal-600 p-2.5 text-white hover:bg-teal-700">
                <Mic className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Voice mode — a call with Brain */}
        {modo === 'voz' && (
          <div className="absolute inset-0 z-20 flex flex-col bg-gradient-to-b from-teal-50 via-white to-violet-50 dark:from-slate-900 dark:via-slate-950 dark:to-violet-950/40">
            <div className="absolute right-4 top-4 flex flex-col gap-1 rounded-full bg-white p-1.5 shadow-md ring-1 ring-slate-200/70 dark:bg-slate-900 dark:ring-slate-800">
              <button onClick={onFecharVoz} aria-label="Encerrar" className="rounded-full p-2.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40">
                <PhoneOff className="h-5 w-5" />
              </button>
              <button
                onClick={onAlternarMic}
                aria-label={ouvindo ? 'Parar de ouvir' : 'Falar'}
                className={`rounded-full p-2.5 ${ouvindo ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
              >
                {ouvindo ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
              </button>
              <button
                onClick={onAlternarLegendas}
                aria-label="Legendas"
                className={`rounded-full p-2.5 ${legendas ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
              >
                <Captions className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6">
              <div className={`transition-transform duration-700 ${ouvindo ? 'scale-110' : pensando ? 'scale-95' : 'scale-100'}`}>
                <Orb size={168} vivo={ouvindo || pensando} />
              </div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {ouvindo ? 'Ouvindo…' : pensando ? 'Fazendo…' : 'Toque no microfone e fale'}
              </p>
            </div>

            <div className="flex max-h-[52%] flex-col gap-3 overflow-y-auto px-4 pb-6">
              {legendas && ultimaFala?.porVoz && (
                <p className="self-end rounded-3xl rounded-br-lg bg-teal-100 px-4 py-2.5 text-[15px] text-slate-900 dark:bg-teal-900/60 dark:text-teal-50">
                  {ultimaFala.texto}
                </p>
              )}
              {!pensando && ultimaResposta && ultimaFala?.porVoz && (
                <>
                  {legendas && (
                    <p className="rounded-3xl rounded-bl-lg bg-white px-4 py-2.5 text-[15px] text-slate-800 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800">
                      {ultimaResposta.texto}
                    </p>
                  )}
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
    </div>
  )
}
