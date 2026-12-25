// =============================================================================
// Nymos Brain — UI data shapes
// Muse-like mobile app: the user asks (typing or by voice) and Nymos, the
// assistant character, runs the command, answering with a short line plus a
// result card.
// =============================================================================

export type Tom = 'bom' | 'atencao' | 'neutro'

export interface Destaque {
  label: string
  valor: string
  tom?: Tom
}

export interface Ponto {
  rotulo: string
  valor: number
}

export type Cartao =
  | {
      tipo: 'linha'
      titulo: string
      subtitulo: string
      unidade: string
      pontos: Ponto[]
      destaques: Destaque[]
    }
  | {
      tipo: 'barras'
      titulo: string
      subtitulo: string
      /** Prefix shown on bar values, e.g. "R$" */
      prefixo: string
      pontos: Ponto[]
      destaques: Destaque[]
    }
  | {
      tipo: 'lista'
      titulo: string
      subtitulo: string
      itens: { hora: string; titulo: string; detalhe: string; tom?: Tom }[]
    }
  | {
      tipo: 'acao'
      titulo: string
      campos: { rotulo: string; valor: string }[]
      status: 'pendente' | 'feita' | 'cancelada'
      /** What Nymos says once confirmed */
      feito: string
    }

export interface Mensagem {
  id: string
  autor: 'usuario' | 'brain'
  texto: string
  cartao?: Cartao
  /** Nymos only — where it looked, e.g. "Apple Health" */
  fonte?: string
  /** Said by voice (shown with a small mic) */
  porVoz?: boolean
}

/** Prototype script: first one whose keywords all appear in the request wins */
export interface Roteiro {
  palavras: string[]
  texto: string
  fonte: string
  cartao?: Cartao
}

export interface NymosBrainData {
  usuario: { nome: string; iniciais: string }
  saudacao: string
  sugestoes: string[]
  roteiros: Roteiro[]
  fallback: string
}

// =============================================================================
// Component Props
// =============================================================================

export type Modo = 'chat' | 'voz'

export interface NymosBrainProps {
  usuario: { nome: string; iniciais: string }
  saudacao: string
  sugestoes: string[]
  mensagens: Mensagem[]
  modo: Modo
  /** Nymos is running the command */
  pensando: boolean
  /** Voice mode: microphone open */
  ouvindo: boolean
  /** Nymos is speaking the answer (avatar moves its mouth) */
  falando: boolean
  /** Voice mode: live captions on */
  legendas: boolean
  onEnviar?: (texto: string, porVoz?: boolean) => void
  onAbrirVoz?: () => void
  onFecharVoz?: () => void
  onAlternarMic?: () => void
  onAlternarLegendas?: () => void
  onConfirmar?: (mensagemId: string) => void
  onCancelar?: (mensagemId: string) => void
  onAnexar?: () => void
}
