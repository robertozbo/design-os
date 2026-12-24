import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Bot, Menu, Mic, PanelRight, Plus } from 'lucide-react'
import type { NymosBrainProps } from '@/../product-clinic/sections/nymos-brain/types'
import { AgentPanel } from './AgentPanel'
import { BlockView, KpiRow } from './Blocks'

/** Brain's mark: a soft teal→violet orb. Pulses while thinking or listening. */
function Orb({ size = 28, vivo = false }: { size?: number; vivo?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 rounded-full bg-gradient-to-br from-teal-400 via-teal-500 to-violet-500 ${vivo ? 'animate-pulse' : ''}`}
      style={{ width: size, height: size, boxShadow: '0 0 0 1px rgba(255,255,255,.25) inset, 0 4px 16px -4px rgba(20,184,166,.55)' }}
    >
      <span className="absolute inset-[22%] rounded-full bg-white/30 blur-[2px]" />
    </span>
  )
}

export function BrainApp({
  perfil,
  personas,
  conversaAtiva,
  pensando,
  ouvindo,
  onTrocarPersona,
  onNovaConversa,
  onAbrirConversa,
  onEnviar,
  onSegurarMic,
  onSoltarMic,
  onConfirmar,
  onCancelar,
  onAbrirTela,
  onPararTarefa,
}: NymosBrainProps) {
  const [texto, setTexto] = useState('')
  const [agenteAberto, setAgenteAberto] = useState(false)
  const [menuAberto, setMenuAberto] = useState(false)
  const fimRef = useRef<HTMLDivElement>(null)
  const pendentes = perfil.agente.aprovacoes.filter((a) => a.acao.status === 'pendente').length
  const mensagens = conversaAtiva?.mensagens ?? []

  useEffect(() => {
    fimRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [mensagens.length, pensando])

  const enviar = (t: string) => {
    const v = t.trim()
    if (!v || pensando) return
    onEnviar?.(v)
    setTexto('')
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-4 pt-5 pb-4">
        <Orb size={26} />
        <span className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">Nymos Brain</span>
      </div>
      <div className="px-3">
        <button
          type="button"
          onClick={() => {
            onNovaConversa?.()
            setMenuAberto(false)
          }}
          className="flex w-full items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nova conversa
        </button>
      </div>
      <nav className="mt-4 flex-1 overflow-y-auto px-3" aria-label="Conversas">
        <p className="px-2 pb-1.5 text-xs font-medium text-slate-400">Conversas</p>
        <ul className="space-y-0.5">
          {perfil.conversas.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => {
                  onAbrirConversa?.(c.id)
                  setMenuAberto(false)
                }}
                className={`w-full rounded-lg px-2.5 py-2 text-left transition-colors ${
                  conversaAtiva?.id === c.id
                    ? 'bg-slate-200/70 dark:bg-slate-800'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <p className="truncate text-sm text-slate-800 dark:text-slate-100">{c.titulo}</p>
                <p className="text-xs text-slate-400">{c.quando}</p>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t border-slate-200 dark:border-slate-800 p-3 space-y-3">
        <div>
          <p className="px-1 pb-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-400">Protótipo · ver como</p>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 dark:bg-slate-900 p-1">
            {personas.map((p) => (
              <button
                key={p.persona}
                type="button"
                onClick={() => onTrocarPersona?.(p.persona)}
                className={`rounded-lg px-1 py-1.5 text-xs font-medium transition-colors ${
                  perfil.persona === p.persona
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {p.papel}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2.5 px-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-800 dark:bg-teal-500/20 dark:text-teal-200">
            {perfil.iniciais}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-50">{perfil.nome}</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {perfil.papel} · {perfil.organizacao}
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-full min-h-[560px] w-full overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Sidebar */}
      <aside className="hidden md:block w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">{sidebar}</aside>
      {menuAberto && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button type="button" aria-label="Fechar menu" className="absolute inset-0 bg-black/40" onClick={() => setMenuAberto(false)} />
          <aside className="relative h-full w-72 bg-slate-50 dark:bg-slate-950 shadow-xl">{sidebar}</aside>
        </div>
      )}

      {/* Conversation */}
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 border-b border-slate-200/70 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur px-3 sm:px-5 py-2.5">
          <button type="button" onClick={() => setMenuAberto(true)} aria-label="Abrir menu" className="md:hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Menu className="w-5 h-5" />
          </button>
          <p className="flex-1 truncate text-sm font-medium text-slate-800 dark:text-slate-100">{conversaAtiva?.titulo ?? 'Nova conversa'}</p>
          <button
            type="button"
            onClick={() => setAgenteAberto((v) => !v)}
            aria-pressed={agenteAberto}
            className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm transition-colors ${
              agenteAberto
                ? 'bg-slate-900 text-white dark:bg-slate-50 dark:text-slate-900'
                : 'border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <PanelRight className="w-4 h-4" />
            Agente
            {pendentes > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1.5 text-[11px] font-semibold text-white">{pendentes}</span>
            )}
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-6 sm:py-10">
            {mensagens.length === 0 ? (
              <div className="pt-4 sm:pt-10">
                <Orb size={44} />
                <h1 className="mt-5 text-2xl sm:text-[28px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">{perfil.saudacao}</h1>
                <p className="mt-6 mb-2.5 text-sm font-medium text-slate-500 dark:text-slate-400">{perfil.resumoTitulo}</p>
                <KpiRow itens={perfil.resumo} />
                {pendentes > 0 && (
                  <button
                    type="button"
                    onClick={() => setAgenteAberto(true)}
                    className="mt-3 flex w-full items-center gap-3 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/5 px-4 py-3 text-left text-sm text-amber-900 dark:text-amber-200 hover:bg-amber-50 transition-colors"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-semibold text-white">{pendentes}</span>
                    {pendentes === 1 ? 'pedido esperando sua aprovação' : 'pedidos esperando sua aprovação'} — ver no Agente
                  </button>
                )}
              </div>
            ) : (
              <ul className="space-y-6">
                {mensagens.map((m) =>
                  m.autor === 'usuario' ? (
                    <li key={m.id} className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-teal-600 px-4 py-2.5 text-[15px] text-white">
                        {m.blocos.map((b, i) => (b.tipo === 'texto' ? <p key={i}>{b.texto}</p> : null))}
                      </div>
                    </li>
                  ) : (
                    <li key={m.id} className="flex gap-3">
                      <Orb size={26} />
                      <div className="min-w-0 flex-1 space-y-3">
                        {m.fontes.length > 0 && (
                          <p className="text-xs text-slate-400">Consultou: {m.fontes.join(' · ')}</p>
                        )}
                        {m.blocos.map((b, i) => (
                          <BlockView key={i} bloco={b} onConfirmar={onConfirmar} onCancelar={onCancelar} onAbrirTela={onAbrirTela} />
                        ))}
                      </div>
                    </li>
                  ),
                )}
              </ul>
            )}
            {pensando && (
              <div className="mt-6 flex items-center gap-3">
                <Orb size={26} vivo />
                <span className="text-sm text-slate-500 dark:text-slate-400">Consultando o Nymos…</span>
              </div>
            )}
            <div ref={fimRef} />
          </div>
        </div>

        {/* Composer */}
        <div className="border-t border-slate-200/70 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 sm:px-6 pt-3 pb-[max(env(safe-area-inset-bottom),12px)]">
          <div className="mx-auto max-w-3xl">
            {mensagens.length === 0 && (
              <div className="mb-2.5 flex gap-2 overflow-x-auto pb-1">
                {perfil.sugestoes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => enviar(s)}
                    className="shrink-0 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-sm text-slate-700 dark:text-slate-200 hover:border-teal-400 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                enviar(texto)
              }}
              className={`flex items-end gap-2 rounded-2xl border bg-white dark:bg-slate-900 p-2 shadow-sm transition-colors ${
                ouvindo ? 'border-teal-400 ring-4 ring-teal-500/10' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              {ouvindo ? (
                <div className="flex flex-1 items-center gap-3 px-2 py-2">
                  <span className="flex items-end gap-0.5 h-5" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} className="w-1 rounded-full bg-teal-500 animate-pulse" style={{ height: `${40 + ((i * 37) % 60)}%`, animationDelay: `${i * 120}ms` }} />
                    ))}
                  </span>
                  <span className="text-sm text-teal-700 dark:text-teal-300">Ouvindo… solte para enviar</span>
                </div>
              ) : (
                <textarea
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      enviar(texto)
                    }
                  }}
                  rows={1}
                  placeholder="Peça qualquer coisa ao Brain"
                  aria-label="Mensagem para o Brain"
                  className="max-h-40 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-[15px] text-slate-900 dark:text-slate-50 placeholder:text-slate-400 outline-none"
                />
              )}
              <button
                type="button"
                aria-label="Segure para falar"
                title="Segure para falar"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId)
                  onSegurarMic?.()
                }}
                onPointerUp={() => ouvindo && onSoltarMic?.()}
                onPointerCancel={() => ouvindo && onSoltarMic?.()}
                onContextMenu={(e) => e.preventDefault()}
                disabled={pensando}
                className={`flex h-10 w-10 shrink-0 touch-none items-center justify-center rounded-xl transition-colors ${
                  ouvindo ? 'bg-teal-600 text-white scale-105' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Mic className="w-5 h-5" />
              </button>
              {!ouvindo && (
                <button
                  type="submit"
                  aria-label="Enviar"
                  disabled={!texto.trim() || pensando}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800 transition-colors"
                >
                  <ArrowUp className="w-5 h-5" />
                </button>
              )}
            </form>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <Bot className="w-3 h-3" />
              O Brain só salva ou envia algo depois do seu ok.
            </p>
          </div>
        </div>
      </main>

      {/* Agent */}
      {agenteAberto && (
        <>
          <div className="hidden lg:block w-[380px] shrink-0">
            <AgentPanel agente={perfil.agente} onFechar={() => setAgenteAberto(false)} onConfirmar={onConfirmar} onCancelar={onCancelar} onAbrirTela={onAbrirTela} onPararTarefa={onPararTarefa} />
          </div>
          <div className="fixed inset-0 z-40 lg:hidden">
            <button type="button" aria-label="Fechar Agente" className="absolute inset-0 bg-black/40" onClick={() => setAgenteAberto(false)} />
            <div className="absolute inset-y-0 right-0 w-full max-w-sm shadow-xl">
              <AgentPanel agente={perfil.agente} onFechar={() => setAgenteAberto(false)} onConfirmar={onConfirmar} onCancelar={onCancelar} onAbrirTela={onAbrirTela} onPararTarefa={onPararTarefa} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
