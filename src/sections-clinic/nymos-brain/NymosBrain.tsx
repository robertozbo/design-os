import { useMemo, useRef, useState } from 'react'
import data from '@/../product-clinic/sections/nymos-brain/data.json'
import type {
  AcaoPendente,
  Bloco,
  Conversa,
  Mensagem,
  NymosBrainData,
  PerfilBrain,
  Persona,
} from '@/../product-clinic/sections/nymos-brain/types'
import { BrainApp } from './components'

// Preview-only: scripted replies per persona so the prototype can be clicked
// through. Brain "consults" for ~1s, answers from the persona's `roteiros`, and
// every confirmation card really changes state (conversation + Agente panel).

const base = data as unknown as NymosBrainData
let seq = 0
const uid = (p: string) => `${p}-${++seq}`
const agora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

function comTokensNovos(blocos: Bloco[]): Bloco[] {
  return blocos.map((b) => (b.tipo === 'confirmacao' ? { ...b, acao: { ...b.acao, token: uid(b.acao.token) } } : b))
}

function mudarAcao(blocos: Bloco[], token: string, fn: (a: AcaoPendente) => AcaoPendente): Bloco[] {
  return blocos.map((b) => (b.tipo === 'confirmacao' && b.acao.token === token ? { ...b, acao: fn(b.acao) } : b))
}

export default function NymosBrainPreview() {
  const [perfis, setPerfis] = useState<PerfilBrain[]>(() => structuredClone(base.perfis))
  const [persona, setPersona] = useState<Persona>('gestor')
  const [ativa, setAtiva] = useState<Record<Persona, string | null>>({
    gestor: 'c-g1',
    profissional: 'c-p1',
    paciente: null,
  })
  const [pensando, setPensando] = useState(false)
  const [ouvindo, setOuvindo] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const perfil = perfis.find((p) => p.persona === persona)!
  const conversa = useMemo(() => perfil.conversas.find((c) => c.id === ativa[persona]) ?? null, [perfil, ativa, persona])

  const atualizar = (fn: (p: PerfilBrain) => PerfilBrain) =>
    setPerfis((list) => list.map((p) => (p.persona === persona ? fn(p) : p)))

  const avisar = (t: string) => {
    setToast(t)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2600)
  }

  const enviar = (texto: string) => {
    let id = ativa[persona]
    const doUsuario: Mensagem = { id: uid('m'), autor: 'usuario', hora: agora(), blocos: [{ tipo: 'texto', texto }], fontes: [] }
    if (!id || !perfil.conversas.some((c) => c.id === id && c.mensagens.length > 0)) {
      const nova: Conversa = { id: id ?? uid('c'), titulo: texto.length > 40 ? `${texto.slice(0, 40)}…` : texto, quando: 'agora', mensagens: [doUsuario] }
      id = nova.id
      atualizar((p) => ({ ...p, conversas: [nova, ...p.conversas.filter((c) => c.id !== nova.id)] }))
      setAtiva((a) => ({ ...a, [persona]: nova.id }))
    } else {
      const alvo = id
      atualizar((p) => ({ ...p, conversas: p.conversas.map((c) => (c.id === alvo ? { ...c, mensagens: [...c.mensagens, doUsuario] } : c)) }))
    }

    setPensando(true)
    const t = texto.toLowerCase()
    const roteiro = perfil.roteiros.find((r) => r.palavras.some((w) => t.includes(w)))
    const alvo = id
    window.setTimeout(() => {
      const resposta: Mensagem = {
        id: uid('m'),
        autor: 'brain',
        hora: agora(),
        fontes: roteiro?.fontes ?? [],
        blocos: roteiro ? comTokensNovos(roteiro.blocos) : [{ tipo: 'texto', texto: perfil.fallback }],
      }
      atualizar((p) => ({ ...p, conversas: p.conversas.map((c) => (c.id === alvo ? { ...c, mensagens: [...c.mensagens, resposta] } : c)) }))
      setPensando(false)
    }, 1100)
  }

  const resolver = (token: string, confirmar: boolean) => {
    atualizar((p) => {
      let titulo = ''
      let resultado = ''
      const fn = (a: AcaoPendente): AcaoPendente => {
        titulo = a.titulo
        resultado = a.resultado
        return { ...a, status: confirmar ? 'confirmada' : 'cancelada' }
      }
      const conversas = p.conversas.map((c) => ({ ...c, mensagens: c.mensagens.map((m) => ({ ...m, blocos: mudarAcao(m.blocos, token, fn) })) }))
      const aprovacoes = p.agente.aprovacoes.map((a) => (a.acao.token === token ? { ...a, acao: fn(a.acao) } : a))
      const ehTarefa = /^(criar tarefa|criar lembrete|criar plano)/i.test(titulo)
      const tarefas =
        confirmar && /^criar tarefa/i.test(titulo)
          ? [{ id: uid('t'), tipo: 'vigia' as const, titulo: 'Avisar se a ocupação de amanhã ficar abaixo de 60%', gatilho: 'todo dia às 18h', proxima: 'hoje · 18:00', ultima: null, ativa: true }, ...p.agente.tarefas]
          : p.agente.tarefas
      const atividade = [
        { id: uid('a'), tipo: confirmar ? ('feito' as const) : ('cancelado' as const), quando: `hoje · ${agora()}`, texto: confirmar ? resultado : `${titulo} — cancelado, nada foi feito`, canal: 'texto' as const },
        ...p.agente.atividade,
      ]
      if (confirmar && ehTarefa) avisar('Apareceu no painel Agente')
      return { ...p, conversas, agente: { ...p.agente, aprovacoes, tarefas, atividade } }
    })
  }

  return (
    <div className="relative h-full">
      <BrainApp
        perfil={perfil}
        personas={perfis.map((p) => ({ persona: p.persona, papel: p.papel === 'Psicóloga' ? 'Profissional' : p.papel }))}
        conversaAtiva={conversa}
        pensando={pensando}
        ouvindo={ouvindo}
        onTrocarPersona={(p) => {
          setPersona(p)
          setPensando(false)
        }}
        onNovaConversa={() => setAtiva((a) => ({ ...a, [persona]: null }))}
        onAbrirConversa={(id) => {
          const c = perfil.conversas.find((x) => x.id === id)
          if (c && c.mensagens.length === 0) avisar('Protótipo: só a primeira conversa tem histórico')
          setAtiva((a) => ({ ...a, [persona]: id }))
        }}
        onEnviar={enviar}
        onSegurarMic={() => setOuvindo(true)}
        onSoltarMic={() => {
          setOuvindo(false)
          enviar(perfil.sugestoes[0])
        }}
        onConfirmar={(t) => resolver(t, true)}
        onCancelar={(t) => resolver(t, false)}
        onAbrirTela={(rota) => avisar(`No app, abriria ${rota}`)}
        onPararTarefa={(id) =>
          atualizar((p) => ({ ...p, agente: { ...p.agente, tarefas: p.agente.tarefas.map((t) => (t.id === id ? { ...t, ativa: false } : t)) } }))
        }
      />
      {toast && (
        <div className="pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-sm text-white shadow-lg dark:bg-white dark:text-slate-900">
          {toast}
        </div>
      )}
    </div>
  )
}
