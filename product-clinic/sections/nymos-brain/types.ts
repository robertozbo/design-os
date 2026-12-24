// =============================================================================
// Nymos Brain — UI data shapes
// Conversation-first app (Muse as reference) for clinic managers, professionals
// and patients. Same Nymos account, data and permissions; Brain acts through the
// capability catalog and asks before any write.
// =============================================================================

export type Persona = 'gestor' | 'profissional' | 'paciente'

export type Tom = 'bom' | 'atencao' | 'neutro'

export interface Kpi {
  label: string
  valor: string
  detalhe?: string
  tom: Tom
}

export type TipoAcao = 'escrita' | 'envio' | 'remocao'

export type StatusAcao = 'pendente' | 'confirmada' | 'cancelada' | 'expirada'

export interface CampoAcao {
  rotulo: string
  valor: string
}

/** Proposed by Brain, executed only after the user confirms (server-held) */
export interface AcaoPendente {
  token: string
  titulo: string
  tipo: TipoAcao
  campos: CampoAcao[]
  status: StatusAcao
  /** Live conversation: "2:00" countdown; inbox: "expira em 22h" */
  expira: string
  /** What Brain says once it ran */
  resultado: string
  rota: string | null
}

export interface PlanoResumo {
  titulo: string
  atual: string
  meta: string
  progresso: number
  ritmo: string
  status: 'no-ritmo' | 'atrasado'
}

export type Bloco =
  | { tipo: 'texto'; texto: string }
  | { tipo: 'kpis'; itens: Kpi[] }
  | { tipo: 'tabela'; titulo: string; colunas: string[]; linhas: string[][] }
  | { tipo: 'confirmacao'; acao: AcaoPendente }
  | { tipo: 'abrir'; rota: string; rotulo: string }
  | { tipo: 'plano'; plano: PlanoResumo }
  | { tipo: 'tarefa'; titulo: string; gatilho: string }

export interface Mensagem {
  id: string
  autor: 'usuario' | 'brain'
  hora: string
  blocos: Bloco[]
  /** Which parts of Nymos Brain consulted — shown like Muse's "used X" */
  fontes: string[]
}

export interface Conversa {
  id: string
  titulo: string
  quando: string
  mensagens: Mensagem[]
}

export interface Aprovacao {
  motivo: string
  tarefa: string
  acao: AcaoPendente
}

export type TipoTarefa = 'vigia' | 'retorno' | 'sequencia'

export interface Tarefa {
  id: string
  tipo: TipoTarefa
  titulo: string
  gatilho: string
  proxima: string | null
  ultima: string | null
  ativa: boolean
}

export interface Atividade {
  id: string
  tipo: 'feito' | 'vai-fazer' | 'expirou' | 'cancelado'
  quando: string
  texto: string
  canal: 'voz' | 'texto' | 'tarefa' | 'whatsapp'
}

export interface Agente {
  aprovacoes: Aprovacao[]
  tarefas: Tarefa[]
  planos: PlanoResumo[]
  atividade: Atividade[]
}

/** Scripted reply for the prototype: first script whose keyword appears in the message wins */
export interface Roteiro {
  palavras: string[]
  fontes: string[]
  blocos: Bloco[]
}

export interface PerfilBrain {
  persona: Persona
  nome: string
  papel: string
  organizacao: string
  iniciais: string
  saudacao: string
  resumoTitulo: string
  resumo: Kpi[]
  sugestoes: string[]
  conversas: Conversa[]
  agente: Agente
  roteiros: Roteiro[]
  /** Reply when no script matches */
  fallback: string
}

export interface NymosBrainData {
  perfis: PerfilBrain[]
}

// =============================================================================
// Component Props
// =============================================================================

export interface NymosBrainProps {
  perfil: PerfilBrain
  /** Prototype-only: switch between the three personas */
  personas: { persona: Persona; papel: string }[]
  conversaAtiva: Conversa | null
  pensando: boolean
  /** Push-to-talk held */
  ouvindo: boolean
  onTrocarPersona?: (p: Persona) => void
  onNovaConversa?: () => void
  onAbrirConversa?: (id: string) => void
  onEnviar?: (texto: string) => void
  onSegurarMic?: () => void
  onSoltarMic?: () => void
  onConfirmar?: (token: string) => void
  onCancelar?: (token: string) => void
  onAbrirTela?: (rota: string) => void
  onPararTarefa?: (id: string) => void
}
