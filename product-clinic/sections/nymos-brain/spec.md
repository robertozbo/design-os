# Nymos Brain Specification

## Overview
App conversacional do Nymos no espírito do Muse (Meta). A pessoa só pede, digitando ou falando, e o assistente Nymos executa o comando: "mostre minhas medidas de frequência cardíaca", "mostre as vendas da clínica em dezembro", "marque retorno da Carla para segunda". A resposta é uma frase curta e, quando ajuda, um cartão com o resultado. Sem menus, painéis ou navegação.

## User Flows
- **Pedir por texto:** a tela vazia mostra a saudação e 4 pedidos de exemplo. A pessoa digita ou toca num exemplo; o Nymos mostra os três pontinhos, responde com uma frase e o cartão do resultado, e diz onde consultou ("Consultou Apple Health · últimos 7 dias").
- **Pedir por voz:** o botão de microfone no campo abre a "chamada" com o Nymos: personagem grande no centro, controles à direita (encerrar em vermelho, microfone, legendas). Enquanto ouve, o personagem cresce; a fala e a resposta aparecem como legenda, com o cartão do resultado embaixo. Encerrar volta à conversa, que guarda tudo o que foi dito.
- **Comandos que mudam algo:** o Nymos mostra o cartão com o que vai fazer e dois botões, **Agora não** e **Pode fazer**. Só executa depois do ok; depois confirma em uma frase ("Pronto. Retorno marcado…").

## UI Requirements
- App mobile no padrão Nymos: tela de 390×844, tema escuro (#0A0E0D; cartão #111615; elevado #1B2120; linha #2A3130), destaque esmeralda e fonte Geist.
- Topo: o **Nymos**, avatar do assistente desenhado só com traços: rosto de uma pessoa (cabelo, sobrancelhas, olhos, nariz, lábios, pescoço e ombros) em linhas esmeralda com brilho, que se desenham ao aparecer. Estados: parado (pisca e respira), ouvindo (ondas de som chegando às orelhas), pensando (olha para cima, três pontinhos) e falando (os lábios se mexem).
- Balão do usuário esmeralda à direita; balão do Nymos #1B2120 à esquerda; cartões com cantos de 24px.
- Cartões: linha (série no tempo, ex. frequência), barras (ex. vendas por semana, sono), lista (ex. agenda) e ação (confirmar).
- Campo em pílula: **+** (anexar), texto "Peça ao Nymos", microfone quando vazio e seta de enviar quando há texto.
- Só tema escuro, como o app mobile do Nymos.

## Out of Scope
- Compras, navegador próprio e negociar em nome do usuário (Muse faz; o Nymos não, por LGPD).

## Configuration
- shell: false
