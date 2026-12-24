# Nymos Brain Specification

## Overview
App conversacional do Nymos, no espírito do Muse (Meta): gestores de clínica, profissionais e pacientes pedem coisas por texto, voz ou WhatsApp, e o Brain faz o trabalho no Nymos que eles já usam — consulta agenda, financeiro, prontuário e dados de saúde, propõe ações e só executa depois do "ok" da pessoa. Continua trabalhando com a tela fechada (tarefas), monta planos com progresso e mostra tudo o que fez. Mesma conta, mesmos dados e mesmas permissões do Nymos; não é um produto com banco próprio. Desenho: `docs/plans/2026-12-24-nymos-brain-design.md` (repo Nymos, PR #2227).

## User Flows
- **Abrir o dia:** a tela inicial cumprimenta pelo nome, mostra 3 números do papel (gestor: receita de ontem, ocupação de hoje, faltas da semana; profissional: consultas de hoje, encaixe livre, evoluções em aberto; paciente: sono, peso, próxima consulta) e avisa quantos pedidos esperam aprovação.
- **Perguntar:** digitar ou segurar o microfone (push-to-talk). O Brain mostra "Consultando o Nymos…", responde com texto curto e, quando ajuda, cartões: números, tabela, plano com progresso e o botão para abrir a tela onde o dado mora. Cada resposta diz o que consultou ("Consultou: Fluxo de caixa · Faturamento").
- **Pedir uma ação:** o Brain propõe com um cartão de confirmação — o que vai salvar/enviar/remover, os campos, e a contagem de 2 min. Nada acontece sem **Confirmar**. Cancelado ou expirado: "Nada foi feito".
- **Deixar rodando:** "me avisa se…" / "me lembra…" vira tarefa (também confirmada). Ela roda sozinha e, quando precisa salvar ou enviar algo, cai em **Aprovações** no painel Agente, com o motivo e a tarefa de origem, e expira (ex.: "expira em 22h").
- **Agente:** botão no topo com contador âmbar. Abas: Aprovações, Tarefas (vigia, retorno, sequência — com **Parar**), Planos (progresso, ritmo, "No ritmo"/"Atrasado") e Atividade (feito, vai fazer, expirou, cancelado, com o canal).
- **Conversas:** lista na lateral; "Nova conversa" volta à tela inicial do dia.

## UI Requirements
- Conversa no centro, coluna de até 768px; lateral de 256px com conversas e o perfil; painel Agente de 380px à direita (sobreposto em telas menores que lg).
- Marca do Brain: orbe teal→violeta, que pulsa enquanto consulta.
- Mensagem do usuário em balão teal à direita; resposta do Brain sem balão, com o orbe.
- Composer com sugestões do papel (na tela inicial), campo de texto, microfone de segurar e enviar; aviso fixo: "O Brain só salva ou envia algo depois do seu ok."
- Light e dark mode; responsivo até 360px (lateral vira menu).
- Protótipo: seletor "ver como" Gestor · Profissional · Paciente no rodapé da lateral.

## Out of Scope
- Compras, navegador próprio e negociar em nome do usuário (Muse faz; Brain não, por LGPD).

## Configuration
- shell: false
