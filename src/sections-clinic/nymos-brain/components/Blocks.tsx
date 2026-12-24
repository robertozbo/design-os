import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Clock, Repeat, ShieldCheck, X } from 'lucide-react'
import type { AcaoPendente, Bloco, Kpi, PlanoResumo } from '@/../product-clinic/sections/nymos-brain/types'

const TOM: Record<Kpi['tom'], string> = {
  bom: 'text-emerald-600 dark:text-emerald-400',
  atencao: 'text-amber-600 dark:text-amber-400',
  neutro: 'text-slate-500 dark:text-slate-400',
}

export function KpiRow({ itens }: { itens: Kpi[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
      {itens.map((k) => (
        <div key={k.label} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">{k.label}</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">{k.valor}</p>
          {k.detalhe && <p className={`mt-0.5 text-xs ${TOM[k.tom]}`}>{k.detalhe}</p>}
        </div>
      ))}
    </div>
  )
}

export function PlanoCard({ plano }: { plano: PlanoResumo }) {
  const atrasado = plano.status === 'atrasado'
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3.5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-900 dark:text-slate-50">{plano.titulo}</p>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
            atrasado
              ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300'
              : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
          }`}
        >
          {atrasado ? 'Atrasado' : 'No ritmo'}
        </span>
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800" role="progressbar" aria-valuenow={plano.progresso} aria-valuemin={0} aria-valuemax={100}>
        <div className={`h-full rounded-full ${atrasado ? 'bg-amber-500' : 'bg-teal-500'}`} style={{ width: `${plano.progresso}%` }} />
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        <span>agora {plano.atual}</span>
        <span>meta {plano.meta}</span>
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Ritmo: {plano.ritmo}</p>
    </div>
  )
}

const TIPO_ACAO: Record<AcaoPendente['tipo'], { rotulo: string; cor: string }> = {
  escrita: { rotulo: 'Vai salvar', cor: 'text-teal-700 dark:text-teal-300' },
  envio: { rotulo: 'Vai enviar', cor: 'text-violet-700 dark:text-violet-300' },
  remocao: { rotulo: 'Vai remover', cor: 'text-rose-700 dark:text-rose-300' },
}

/** Brain proposed this; nothing runs until the user confirms. */
export function ConfirmCard({
  acao,
  onConfirmar,
  onCancelar,
  onAbrirTela,
}: {
  acao: AcaoPendente
  onConfirmar?: (t: string) => void
  onCancelar?: (t: string) => void
  onAbrirTela?: (r: string) => void
}) {
  const ao_vivo = /^\d+:\d{2}$/.test(acao.expira)
  const [restante, setRestante] = useState(120)
  const pendente = acao.status === 'pendente'

  useEffect(() => {
    if (!pendente || !ao_vivo) return
    const id = window.setInterval(() => setRestante((s) => Math.max(0, s - 1)), 1000)
    return () => window.clearInterval(id)
  }, [pendente, ao_vivo])

  const expirada = acao.status === 'expirada' || (ao_vivo && pendente && restante === 0)
  const tipo = TIPO_ACAO[acao.tipo]

  return (
    <div
      className={`rounded-2xl border px-4 py-3.5 transition-colors ${
        acao.status === 'confirmada'
          ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-500/30 dark:bg-emerald-500/5'
          : pendente && !expirada
            ? 'border-teal-300 bg-white shadow-sm dark:border-teal-500/40 dark:bg-slate-900'
            : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50'
      }`}
    >
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className={`inline-flex items-center gap-1.5 font-medium ${tipo.cor}`}>
          <ShieldCheck className="w-3.5 h-3.5" />
          {tipo.rotulo} · precisa do seu ok
        </span>
        {pendente && !expirada && (
          <span className="inline-flex items-center gap-1 text-slate-400 tabular-nums">
            <Clock className="w-3 h-3" />
            {ao_vivo ? `${Math.floor(restante / 60)}:${String(restante % 60).padStart(2, '0')}` : acao.expira}
          </span>
        )}
      </div>
      <p className="mt-2 text-[15px] font-medium text-slate-900 dark:text-slate-50">{acao.titulo}</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        {acao.campos.map((c) => (
          <div key={c.rotulo} className="contents">
            <dt className="text-slate-500 dark:text-slate-400">{c.rotulo}</dt>
            <dd className="text-slate-800 dark:text-slate-200">{c.valor}</dd>
          </div>
        ))}
      </dl>

      {pendente && !expirada && (
        <div className="mt-3.5 flex gap-2">
          <button
            type="button"
            onClick={() => onConfirmar?.(acao.token)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 px-3 py-2 text-sm font-medium text-white transition-colors"
          >
            <Check className="w-4 h-4" />
            Confirmar
          </button>
          <button
            type="button"
            onClick={() => onCancelar?.(acao.token)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
            Cancelar
          </button>
        </div>
      )}
      {acao.status === 'confirmada' && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-sm text-emerald-700 dark:text-emerald-300">
            <Check className="w-4 h-4" />
            {acao.resultado}
          </span>
          {acao.rota && <OpenChip rota={acao.rota} rotulo="Ver" onAbrirTela={onAbrirTela} />}
        </div>
      )}
      {acao.status === 'cancelada' && <p className="mt-3 text-sm text-slate-500">Cancelado. Nada foi feito.</p>}
      {expirada && <p className="mt-3 text-sm text-slate-500">Expirou. Nada foi feito.</p>}
    </div>
  )
}

function OpenChip({ rota, rotulo, onAbrirTela }: { rota: string; rotulo: string; onAbrirTela?: (r: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onAbrirTela?.(rota)}
      className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
    >
      {rotulo}
      <ArrowUpRight className="w-3 h-3" />
    </button>
  )
}

export function BlockView({
  bloco,
  onConfirmar,
  onCancelar,
  onAbrirTela,
}: {
  bloco: Bloco
  onConfirmar?: (t: string) => void
  onCancelar?: (t: string) => void
  onAbrirTela?: (r: string) => void
}) {
  switch (bloco.tipo) {
    case 'texto':
      return <p className="text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">{bloco.texto}</p>
    case 'kpis':
      return <KpiRow itens={bloco.itens} />
    case 'tabela':
      return (
        <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <p className="px-3.5 pt-3 pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">{bloco.titulo}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-slate-100 dark:border-slate-800 text-left text-xs text-slate-500 dark:text-slate-400">
                  {bloco.colunas.map((c) => (
                    <th key={c} className="px-3.5 py-2 font-medium">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bloco.linhas.map((l, i) => (
                  <tr key={i} className="border-b last:border-0 border-slate-100 dark:border-slate-800">
                    {l.map((v, j) => (
                      <td key={j} className={`px-3.5 py-2 whitespace-nowrap ${j === 0 ? 'tabular-nums text-slate-500 dark:text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    case 'confirmacao':
      return <ConfirmCard acao={bloco.acao} onConfirmar={onConfirmar} onCancelar={onCancelar} onAbrirTela={onAbrirTela} />
    case 'abrir':
      return (
        <div>
          <OpenChip rota={bloco.rota} rotulo={bloco.rotulo} onAbrirTela={onAbrirTela} />
        </div>
      )
    case 'plano':
      return <PlanoCard plano={bloco.plano} />
    case 'tarefa':
      return (
        <div className="inline-flex items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-500/30 bg-violet-50/60 dark:bg-violet-500/5 px-3 py-2 text-sm text-violet-800 dark:text-violet-200">
          <Repeat className="w-4 h-4" />
          {bloco.titulo} · {bloco.gatilho}
        </div>
      )
  }
}
