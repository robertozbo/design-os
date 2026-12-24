import data from '@/../product/sections/assistente-nymos/data.json'
import type { AssistenteNymosProps } from '@/../product/sections/assistente-nymos/types'
import { useAssistantDemo } from '@/sections/assistente-nymos/useAssistantDemo'
import { AssistantLauncher } from '@/sections/assistente-nymos/components/AssistantLauncher'
import { AssistenteNymos as AssistenteNymosView } from './components/AssistenteNymos'

export default function AssistenteNymosPreview() {
  const props = data as unknown as AssistenteNymosProps
  const demo = useAssistantDemo(props)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        [data-nymos-assistente],
        [data-nymos-assistente] * {
          font-family: 'DM Sans', ui-sans-serif, system-ui, sans-serif;
        }
        [data-nymos-assistente] .font-mono,
        [data-nymos-assistente] .font-mono * {
          font-family: 'IBM Plex Mono', ui-monospace, monospace;
        }
      `}</style>
      <div data-nymos-assistente>
        <AssistantLauncher
          variant="desktop"
          hasProactiveSuggestion={props.proactiveSuggestion?.status === 'pending'}
          onInvoke={(mode) => console.log('[AssistenteNymos] invoke:', mode)}
          onClose={() => console.log('[AssistenteNymos] close')}
        >
          {(close) => (
            <AssistenteNymosView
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
              onInvoke={(mode) =>
                console.log('[AssistenteNymos] invoke:', mode)
              }
              onClose={close}
              onToggleMic={(next) =>
                console.log('[AssistenteNymos] toggle mic:', next)
              }
              onToggleTts={(next) =>
                console.log('[AssistenteNymos] toggle tts:', next)
              }
              onSwitchToText={() =>
                console.log('[AssistenteNymos] switch to text')
              }
              onSendText={demo.onSendText}
              onDrillDown={(path) =>
                console.log('[AssistenteNymos] drill down:', path)
              }
              onForgetMemory={demo.onForgetMemory}
              onOpenMemories={() =>
                console.log('[AssistenteNymos] open memories')
              }
              onAcceptProactive={(id) =>
                console.log('[AssistenteNymos] accept proactive:', id)
              }
              onDismissProactive={(id) =>
                console.log('[AssistenteNymos] dismiss proactive:', id)
              }
              onOpenHistory={() =>
                console.log('[AssistenteNymos] open history')
              }
              onSelectSession={(id) =>
                console.log('[AssistenteNymos] select session:', id)
              }
              onExportSession={(id) =>
                console.log('[AssistenteNymos] export session:', id)
              }
            />
          )}
        </AssistantLauncher>
      </div>
    </>
  )
}
