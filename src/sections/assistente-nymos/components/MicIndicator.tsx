import type { MicState } from '@/../product/sections/assistente-nymos/types'
import { Mic, MicOff } from 'lucide-react'

interface MicIndicatorProps {
  state: MicState
  /** Push-to-talk: the mic is open only while the button is held */
  onPressStart?: () => void
  onPressEnd?: () => void
  size?: 'md' | 'lg'
}

const STATE_LABEL: Record<MicState, string> = {
  idle: 'SEGURE PARA FALAR',
  listening: 'SOLTE PARA ENVIAR',
  thinking: 'AGUARDE',
  speaking: 'NYMOS FALANDO',
  muted: 'MIC OFF',
}

export function MicIndicator({ state, onPressStart, onPressEnd, size = 'md' }: MicIndicatorProps) {
  const isListening = state === 'listening'
  const isThinking = state === 'thinking'
  const isSpeaking = state === 'speaking'
  const isMuted = state === 'muted'
  const disabled = isMuted || isThinking

  const color = isMuted
    ? 'text-rose-400 border-rose-400/60'
    : isThinking
      ? 'text-orange-300 border-orange-400/60'
      : isListening
        ? 'text-slate-950 border-teal-200 bg-teal-300'
        : isSpeaking
          ? 'text-slate-400 border-slate-600/60'
          : 'text-teal-300 border-teal-400/70'

  const labelColor = isMuted
    ? 'text-rose-400'
    : isThinking
      ? 'text-orange-300'
      : isSpeaking
        ? 'text-slate-500'
        : 'text-teal-300'

  const dims = size === 'lg' ? 'w-16 h-16' : 'w-12 h-12'
  const icon = size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'

  // Holding during `speaking` interrupts the TTS — the user takes the turn back
  const start = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return
    e.currentTarget.setPointerCapture(e.pointerId)
    onPressStart?.()
  }
  const end = () => {
    if (isListening) onPressEnd?.()
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        {isListening && (
          <>
            <span
              aria-hidden="true"
              className="absolute inset-0 -m-2 rounded-full border border-teal-400/40 animate-ping"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 -m-1 rounded-full border border-teal-300/60 animate-pulse"
            />
          </>
        )}
        <button
          type="button"
          aria-label="Segure para falar com o Nymos"
          aria-pressed={isListening}
          disabled={disabled}
          onPointerDown={start}
          onPointerUp={end}
          onPointerCancel={end}
          onContextMenu={(e) => e.preventDefault()}
          className={`
            relative ${dims} rounded-full touch-none
            flex items-center justify-center
            border ${color}
            ${isListening ? '' : 'bg-slate-950/80'} backdrop-blur-sm
            transition-all duration-200
            ${isListening ? 'scale-110 shadow-[0_0_24px_rgba(45,212,191,0.6)]' : ''}
            ${disabled ? 'cursor-not-allowed opacity-80' : 'cursor-pointer hover:border-teal-300'}
          `}
        >
          {isMuted ? <MicOff className={icon} /> : <Mic className={icon} />}
        </button>
      </div>

      <span className={`text-[10px] font-mono tracking-[0.22em] uppercase ${labelColor}`}>
        {STATE_LABEL[state]}
      </span>
    </div>
  )
}
