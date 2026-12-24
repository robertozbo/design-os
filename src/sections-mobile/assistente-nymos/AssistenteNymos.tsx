import data from '@/../product-mobile/sections/assistente-nymos/data.json'
import type { AssistenteNymosProps } from '@/../product/sections/assistente-nymos/types'
import { useAssistantDemo } from '@/sections/assistente-nymos/useAssistantDemo'
import { AssistantLauncher } from '@/sections/assistente-nymos/components/AssistantLauncher'
import { AssistenteNymosMobile } from './components/AssistenteNymosMobile'

export default function AssistenteNymosMobilePreview() {
  const props = data as unknown as AssistenteNymosProps
  const demo = useAssistantDemo(props)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap');
        [data-nymos-mobile],
        [data-nymos-mobile] * {
          font-family: 'Geist', ui-sans-serif, system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        [data-nymos-mobile] .font-mono,
        [data-nymos-mobile] .tabular-nums {
          font-family: 'Geist Mono', ui-monospace, monospace;
        }
        [data-nymos-mobile] .no-scrollbar::-webkit-scrollbar { display: none; }
        [data-nymos-mobile] .no-scrollbar { scrollbar-width: none; }
      `}</style>
      <div data-nymos-mobile className="min-h-full relative">
        <AssistantLauncher
          variant="mobile"
          hasProactiveSuggestion={props.proactiveSuggestion?.status === 'pending'}
          onInvoke={(mode) => console.log('[mobile] invoke:', mode)}
          onClose={() => console.log('[mobile] close')}
        >
          {(close) => (
            <AssistenteNymosMobile
              userProfile={props.userProfile}
              vitalsSnapshot={props.vitalsSnapshot}
              hudPanels={props.hudPanels}
              currentSession={demo.session}
              onPushToTalkStart={demo.onPushToTalkStart}
              onPushToTalkEnd={demo.onPushToTalkEnd}
              onConfirmAction={demo.onConfirmAction}
              onCancelAction={demo.onCancelAction}
              recentSessions={props.recentSessions}
              memories={demo.memories}
              standingTasks={demo.standingTasks}
              approvals={demo.approvals}
              plans={demo.plans}
              activity={demo.activity}
              onCancelTask={demo.onCancelTask}
              proactiveSuggestion={props.proactiveSuggestion}
              onInvoke={(mode) => console.log('[mobile] invoke:', mode)}
              onClose={close}
              onToggleMic={(next) => console.log('[mobile] toggle mic:', next)}
              onToggleTts={(next) => console.log('[mobile] toggle tts:', next)}
              onSwitchToText={() => console.log('[mobile] switch to text')}
              onSendText={demo.onSendText}
              onDrillDown={(p) => console.log('[mobile] drill down:', p)}
              onForgetMemory={demo.onForgetMemory}
              onOpenMemories={() => console.log('[mobile] open memories')}
              onAcceptProactive={(id) => console.log('[mobile] accept proactive:', id)}
              onDismissProactive={(id) => console.log('[mobile] dismiss proactive:', id)}
              onOpenHistory={() => console.log('[mobile] open history')}
              onSelectSession={(id) => console.log('[mobile] select session:', id)}
              onExportSession={(id) => console.log('[mobile] export session:', id)}
            />
          )}
        </AssistantLauncher>
      </div>
    </>
  )
}
