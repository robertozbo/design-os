import { Check, X } from 'lucide-react'
import type { Cartao, Destaque, Ponto, Tom } from '@/../product-clinic/sections/nymos-brain/types'

// Nymos mobile palette: #0A0E0D app, #111615 card, #1B2120 raised, #2A3130 line, emerald accent.

const tomTexto: Record<Tom, string> = {
  bom: 'text-emerald-400',
  atencao: 'text-amber-400',
  neutro: 'text-slate-50',
}

const tomPonto: Record<Tom, string> = {
  bom: 'bg-emerald-400',
  atencao: 'bg-amber-400',
  neutro: 'bg-slate-600',
}

function fmt(v: number, prefixo = '') {
  if (prefixo === 'R$') return v >= 1000 ? `${(v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mil` : `R$ ${v}`
  return v.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
}

function Cabecalho({ titulo, subtitulo }: { titulo: string; subtitulo: string }) {
  return (
    <div className="mb-3">
      <p className="text-[15px] font-semibold text-slate-50">{titulo}</p>
      <p className="text-xs text-slate-400">{subtitulo}</p>
    </div>
  )
}

function Destaques({ itens }: { itens: Destaque[] }) {
  return (
    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#2A3130] pt-3">
      {itens.map((d) => (
        <div key={d.label}>
          <p className="text-[11px] text-slate-400">{d.label}</p>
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
  const y = (v: number) => 14 + (1 - (v - min) / (max - min)) * (h - 24)
  const d = pontos.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.valor)}`).join(' ')
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-28 w-full" role="img" aria-label={`Gráfico em ${unidade}`}>
        <defs>
          <linearGradient id="nymos-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#34D399" stopOpacity="0.3" />
            <stop offset="1" stopColor="#34D399" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L${x(pontos.length - 1)},${h} L${x(0)},${h} Z`} fill="url(#nymos-area)" />
        <path d={d} fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pontos.map((p, i) => (
          <g key={p.rotulo}>
            <circle cx={x(i)} cy={y(p.valor)} r="3.5" fill="#0A0E0D" stroke="#34D399" strokeWidth="2" />
            <text x={x(i)} y={y(p.valor) - 8} textAnchor="middle" className="fill-slate-400 text-[9px]">
              {p.valor}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex justify-between px-[2%] text-[10px] text-slate-500">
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
          <span className="text-[10px] tabular-nums text-slate-400">{fmt(p.valor, prefixo)}</span>
          <div
            className="w-full rounded-t-md bg-gradient-to-t from-emerald-600 to-emerald-400"
            style={{ height: `${Math.max(6, (p.valor / max) * 88)}px` }}
          />
          <span className="text-[10px] text-slate-500">{p.rotulo}</span>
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
  const base = 'w-full rounded-3xl border border-[#2A3130] bg-[#111615] p-4'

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
        <ul className="divide-y divide-[#2A3130]">
          {cartao.itens.map((it) => (
            <li key={it.hora} className="flex items-center gap-3 py-2">
              <span className="w-11 text-xs font-medium tabular-nums text-slate-400">{it.hora}</span>
              <span className={`h-2 w-2 shrink-0 rounded-full ${tomPonto[it.tom ?? 'neutro']}`} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-50">{it.titulo}</p>
                <p className="truncate text-xs text-slate-400">{it.detalhe}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )

  return (
    <div className={base}>
      <p className="mb-2 text-[15px] font-semibold text-slate-50">{cartao.titulo}</p>
      <dl className="space-y-1.5">
        {cartao.campos.map((c) => (
          <div key={c.rotulo} className="flex justify-between gap-3 text-sm">
            <dt className="text-slate-400">{c.rotulo}</dt>
            <dd className="text-right font-medium text-slate-50">{c.valor}</dd>
          </div>
        ))}
      </dl>
      {cartao.status === 'pendente' ? (
        <div className="mt-4 flex gap-2">
          <button onClick={onCancelar} className="flex-1 rounded-full bg-[#1B2120] py-2.5 text-sm font-medium text-slate-200 active:scale-95">
            Agora não
          </button>
          <button onClick={onConfirmar} className="flex-1 rounded-full bg-emerald-500 py-2.5 text-sm font-semibold text-[#0E1A17] active:scale-95">
            Pode fazer
          </button>
        </div>
      ) : (
        <p className={`mt-3 flex items-center gap-1.5 text-sm font-medium ${cartao.status === 'feita' ? 'text-emerald-400' : 'text-slate-400'}`}>
          {cartao.status === 'feita' ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
          {cartao.status === 'feita' ? 'Feito' : 'Cancelado · nada foi feito'}
        </p>
      )}
    </div>
  )
}
