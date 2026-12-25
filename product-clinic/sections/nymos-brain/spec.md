# Nymos Brain Specification

## Overview
App conversacional do Nymos no espírito do Muse (Meta). A pessoa só pede, digitando ou falando, e o Brain executa o comando no Nymos: "mostre minhas medidas de frequência cardíaca", "mostre as vendas da clínica em dezembro", "marque retorno da Carla para segunda". A resposta é uma frase curta e, quando ajuda, um cartão com o resultado. Sem menus, painéis ou navegação.

## User Flows
- **Pedir por texto:** a tela vazia mostra a saudação e 4 pedidos de exemplo. A pessoa digita ou toca num exemplo; o Brain mostra os três pontinhos, responde com uma frase e o cartão do resultado, e diz onde consultou ("Consultou Apple Health · últimos 7 dias").
- **Pedir por voz:** o botão de microfone no campo abre a "chamada" com o Brain: orb grande no centro, controles à direita (encerrar em vermelho, microfone, legendas). Enquanto ouve, o orb cresce; a fala e a resposta aparecem como legenda, com o cartão do resultado embaixo. Encerrar volta à conversa, que guarda tudo o que foi dito.
- **Comandos que mudam algo:** o Brain mostra o cartão com o que vai fazer e dois botões, **Agora não** e **Pode fazer**. Só executa depois do ok; depois confirma em uma frase ("Pronto. Retorno marcado…").

## UI Requirements
- Coluna única de até 448px, centralizada (app de celular); fundo slate-50.
- Topo: orb do Brain (teal→violeta) com o rótulo "Brain", como o avatar do Muse.
- Balão do usuário teal-100 à direita; balão do Brain branco à esquerda; cartões brancos com cantos de 24px e sombra suave.
- Cartões: linha (série no tempo, ex. frequência), barras (ex. vendas por semana, sono), lista (ex. agenda) e ação (confirmar).
- Campo em pílula: **+** (anexar), texto "Peça ao Brain", microfone quando vazio e seta de enviar quando há texto.
- Light e dark mode; responsivo até 360px.

## Out of Scope
- Compras, navegador próprio e negociar em nome do usuário (Muse faz; Brain não, por LGPD).

## Configuration
- shell: false
