import { useState } from 'react'
import { Bell, CalendarClock, Eye, ListChecks, X } from 'lucide-react'
import type { Agente, TipoTarefa } from '@/../product-clinic/sections/nymos-brain/types'
import { ConfirmCard, PlanoCard } from './Blocks'

type Aba = 'aprovacoes' | 'tarefas' | 'planos' | 'atividade'

const ICONE: Record<TipoTarefa, typeof Eye> = { vigia: Eye, retorno: CalendarClock, sequencia: ListChecks }
const TIPO: Record<TipoTarefa, string> = { vigia: 'Vigia', retorno: 'Retorno', sequencia: 'Sequência' }
const ATIV: Record<string, { rotulo: string; ponto: string }> = {
  'vai-fazer': { rotulo: 'Vai fazer', ponto: 'bg-teal-500' },
  feito: { rotulo: 'Feito', ponto: 'bg-slate-400' },
  expirou: { rotulo: 'Expirou', ponto: 'bg-slate-300 dark:bg-slate-600' },
  cancelado: { rotulo: 'Cancelado', ponto: 'bg-slate-300 dark:bg-slate-600' },
}

interface AgentPanelProps {
  agente: Agente
  onFechar: () => void
  onConfirmar?: (t: string) => void
  onCancelar?: (t: string) => void
  onAbrirTela?: (r: string) => void
  onPararTarefa?: (id: string) => void
}

/** What Brain is doing while nobody is looking: approvals, standing tasks, plans and its activity log. */
export function AgentPanel({ agente, onFechar, onConfirmar, onCancelar, onAbrirTela, onPararTarefa }: AgentPanelProps) {
  const pendentes = agente.aprovacoes.filter((a) => a.acao.status === 'pendente').length
  const ativas = agente.tarefas.filter((t) => t.ativa)
  const [aba, setAba] = useState<Aba>(pendentes > 0 ? 'aprovacoes' : 'tarefas')

  const abas: { id: Aba; rotulo: string; n?: number }[] = [
    { id: 'aprovacoes', rotulo: 'Aprovações', n: pendentes },
    { id: 'tarefas', rotulo: 'Tarefas', n: ativas.length },
    { id: 'planos', rotulo: 'Planos', n: agente.planos.length },
    { id: 'atividade', rotulo: 'Atividade' },
  ]

  return (
    <aside className="flex h-full w-full flex-col bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800">
      <header className="flex items-center justify-between px-5 pt-5 pb-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">Agente</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">O que o Brain faz enquanto você não está aqui</p>
        </div>
        <button type="button" onClick={onFechar} aria-label="Fechar painel" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
          <X className="w-4 h-4" />
        </button>
      </header>

      <div role="tablist" className="flex gap-1 px-4 pb-3 overflow-x-auto border-b border-slate-100 dark:border-slate-800">
        {abas.map((a) => (
          <button
            key={a.id}
            role="tab"
            type="button"
            aria-selected={aba === a.id}
            onClick={() => setAba(a.id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors ${
              aba === a.id
                ? 'bg-slate-900 text-white dark:bg-slate-50 dark:text-slate-900'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {a.rotulo}
            {a.n != null && a.n > 0 && (
              <span className={`ml-1.5 text-xs ${a.id === 'aprovacoes' ? 'text-amber-500' : 'opacity-60'}`}>{a.n}</span>
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {aba === 'aprovacoes' &&
          (agente.aprovacoes.length === 0 ? (
            <Vazio texto="Nada esperando você." />
          ) : (
            <ul className="space-y-4">
              {agente.aprovacoes.map((a) => (
                <li key={a.acao.token}>
                  <p className="mb-2 flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <Bell className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
                    <span>
                      {a.motivo} <span className="text-slate-400">· tarefa “{a.tarefa}”</span>
                    </span>
                  </p>
                  <ConfirmCard acao={a.acao} onConfirmar={onConfirmar} onCancelar={onCancelar} onAbrirTela={onAbrirTela} />
                </li>
              ))}
            </ul>
          ))}

        {aba === 'tarefas' &&
          (ativas.length === 0 ? (
            <Vazio texto="Nenhuma tarefa. Peça “me avisa se…” na conversa." />
          ) : (
            <ul className="space-y-2">
              {ativas.map((t) => {
                const Icone = ICONE[t.tipo]
                return (
                  <li key={t.id} className="flex gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-3">
                    <Icone className="w-4 h-4 mt-0.5 shrink-0 text-teal-600 dark:text-teal-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-50">{t.titulo}</p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {TIPO[t.tipo]} · {t.gatilho}
                        {t.proxima && <> · próxima {t.proxima}</>}
                      </p>
                      {t.ultima && <p className="mt-1 text-xs text-slate-400">Última: {t.ultima}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => onPararTarefa?.(t.id)}
                      className="self-start rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300 hover:border-rose-300 hover:text-rose-600"
                    >
                      Parar
                    </button>
                  </li>
                )
              })}
            </ul>
          ))}

        {aba === 'planos' && (
          <div className="space-y-3">
            {agente.planos.length === 0 ? <Vazio texto="Nenhum plano ainda." /> : agente.planos.map((p) => <PlanoCard key={p.titulo} plano={p} />)}
          </div>
        )}

        {aba === 'atividade' && (
          <ol className="relative ml-1.5 space-y-4 border-l border-slate-200 dark:border-slate-800">
            {agente.atividade.map((a) => (
              <li key={a.id} className="relative pl-4">
                <span className={`absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full ${ATIV[a.tipo].ponto}`} />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className={a.tipo === 'vai-fazer' ? 'text-teal-600 dark:text-teal-400 font-medium' : ''}>{ATIV[a.tipo].rotulo}</span> · {a.quando} · {a.canal}
                </p>
                <p className={`mt-0.5 text-sm ${a.tipo === 'expirou' || a.tipo === 'cancelado' ? 'text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>{a.texto}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </aside>
  )
}

function Vazio({ texto }: { texto: string }) {
  return <p className="py-12 text-center text-sm text-slate-400">{texto}</p>
}
