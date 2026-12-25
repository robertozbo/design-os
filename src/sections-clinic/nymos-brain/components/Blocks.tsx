import { Check, X } from 'lucide-react'
import type { Cartao, Destaque, Ponto, Tom } from '@/../product-clinic/sections/nymos-brain/types'

const tomTexto: Record<Tom, string> = {
  bom: 'text-teal-700 dark:text-teal-300',
  atencao: 'text-amber-700 dark:text-amber-300',
  neutro: 'text-slate-900 dark:text-slate-50',
}

const tomPonto: Record<Tom, string> = {
  bom: 'bg-teal-500',
  atencao: 'bg-amber-500',
  neutro: 'bg-slate-300 dark:bg-slate-600',
}

function fmt(v: number, prefixo = '') {
  if (prefixo === 'R$') return v >= 1000 ? `R$ ${(v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mil` : `R$ ${v}`
  return v.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
}

function Cabecalho({ titulo, subtitulo }: { titulo: string; subtitulo: string }) {
  return (
    <div className="mb-3">
      <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-50">{titulo}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{subtitulo}</p>
    </div>
  )
}

function Destaques({ itens }: { itens: Destaque[] }) {
  return (
    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
      {itens.map((d) => (
        <div key={d.label}>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{d.label}</p>
          <p className={`text-sm font-semibold tabular-nums ${tomTexto[d.tom ?? 'neutro']}`}>{d.valor}</p>
        </div>
      ))}
    </div>
  )
}

function Linha({ pontos, unidade }: { pontos: Ponto[]; unidade: string }) {
  const w = 300
  const h = 110
  const vals = pontos.map((p) => p.valor)
  const min = Math.min(...vals) - 3
  const max = Math.max(...vals) + 3
  const x = (i: number) => 12 + (i * (w - 24)) / (pontos.length - 1)
  const y = (v: number) => 10 + (1 - (v - min) / (max - min)) * (h - 20)
  const d = pontos.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.valor)}`).join(' ')
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-28 w-full" role="img" aria-label={`Gráfico em ${unidade}`}>
        <defs>
          <linearGradient id="brain-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="rgb(20 184 166)" stopOpacity="0.25" />
            <stop offset="1" stopColor="rgb(20 184 166)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L${x(pontos.length - 1)},${h} L${x(0)},${h} Z`} fill="url(#brain-area)" />
        <path d={d} fill="none" stroke="rgb(20 184 166)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pontos.map((p, i) => (
          <g key={p.rotulo}>
            <circle cx={x(i)} cy={y(p.valor)} r="3.5" className="fill-white stroke-teal-500 dark:fill-slate-900" strokeWidth="2" />
            <text x={x(i)} y={y(p.valor) - 8} textAnchor="middle" className="fill-slate-500 text-[9px] dark:fill-slate-400">
              {p.valor}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex justify-between px-[2%] text-[10px] text-slate-400">
        {pontos.map((p) => (
          <span key={p.rotulo}>{p.rotulo}</span>
        ))}
      </div>
    </div>
  )
}

function Barras({ pontos, prefixo }: { pontos: Ponto[]; prefixo: string }) {
  const max = Math.max(...pontos.map((p) => p.valor))
  return (
    <div className="flex h-32 items-end gap-2">
      {pontos.map((p) => (
        <div key={p.rotulo} className="flex flex-1 flex-col items-center gap-1">
          <span className="text-[10px] tabular-nums text-slate-500 dark:text-slate-400">{fmt(p.valor, prefixo)}</span>
          <div
            className="w-full rounded-t-md bg-gradient-to-t from-teal-500 to-teal-300 dark:from-teal-600 dark:to-teal-400"
            style={{ height: `${Math.max(6, (p.valor / max) * 88)}px` }}
          />
          <span className="text-[10px] text-slate-400">{p.rotulo}</span>
        </div>
      ))}
    </div>
  )
}

export function CartaoView({
  cartao,
  onConfirmar,
  onCancelar,
}: {
  cartao: Cartao
  onConfirmar?: () => void
  onCancelar?: () => void
}) {
  const base = 'w-full rounded-3xl bg-white p-4 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)] ring-1 ring-slate-200/70 dark:bg-slate-900 dark:ring-slate-800'

  if (cartao.tipo === 'linha')
    return (
      <div className={base}>
        <Cabecalho titulo={cartao.titulo} subtitulo={cartao.subtitulo} />
        <Linha pontos={cartao.pontos} unidade={cartao.unidade} />
        <Destaques itens={cartao.destaques} />
      </div>
    )

  if (cartao.tipo === 'barras')
    return (
      <div className={base}>
        <Cabecalho titulo={cartao.titulo} subtitulo={cartao.subtitulo} />
        <Barras pontos={cartao.pontos} prefixo={cartao.prefixo} />
        <Destaques itens={cartao.destaques} />
      </div>
    )

  if (cartao.tipo === 'lista')
    return (
      <div className={base}>
        <Cabecalho titulo={cartao.titulo} subtitulo={cartao.subtitulo} />
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {cartao.itens.map((it) => (
            <li key={it.hora} className="flex items-center gap-3 py-2">
              <span className="w-11 text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">{it.hora}</span>
              <span className={`h-2 w-2 shrink-0 rounded-full ${tomPonto[it.tom ?? 'neutro']}`} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-50">{it.titulo}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{it.detalhe}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )

  return (
    <div className={base}>
      <p className="mb-2 text-[15px] font-semibold text-slate-900 dark:text-slate-50">{cartao.titulo}</p>
      <dl className="space-y-1.5">
        {cartao.campos.map((c) => (
          <div key={c.rotulo} className="flex justify-between gap-3 text-sm">
            <dt className="text-slate-500 dark:text-slate-400">{c.rotulo}</dt>
            <dd className="text-right font-medium text-slate-900 dark:text-slate-50">{c.valor}</dd>
          </div>
        ))}
      </dl>
      {cartao.status === 'pendente' ? (
        <div className="mt-4 flex gap-2">
          <button
            onClick={onCancelar}
            className="flex-1 rounded-full bg-slate-100 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Agora não
          </button>
          <button
            onClick={onConfirmar}
            className="flex-1 rounded-full bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Pode fazer
          </button>
        </div>
      ) : (
        <p
          className={`mt-3 flex items-center gap-1.5 text-sm font-medium ${
            cartao.status === 'feita' ? 'text-teal-700 dark:text-teal-300' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {cartao.status === 'feita' ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
          {cartao.status === 'feita' ? 'Feito' : 'Cancelado · nada foi feito'}
        </p>
      )}
    </div>
  )
}
