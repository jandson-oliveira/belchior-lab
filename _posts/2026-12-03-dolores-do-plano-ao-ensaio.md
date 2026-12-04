---
title: "Dolores — Parte 2: do plano ao primeiro ensaio"
date: 2026-12-03 15:10:00 -0300
category: tecnologia
author: Jandson Mendes
series: dolores
series_title: Dolores
series_part: 2
description: "A Dolores começa a ligar sua ideia de continuidade a um laboratório real. O que já foi ensaiado e o que ainda precisa amadurecer."
cover: /assets/articles/dolores-parte2-exclusiva.jpg
cover_alt: "Duas caixas de fichas de memória conectadas por uma fita terracota, com luz de fim de tarde."
image_credit: "Ilustração editorial gerada por IA para o Belchior Lab; não é captura da Dolores."
---

Um projeto começa com uma ideia grande. Depois vem uma pergunta menor, e geralmente mais difícil: qual pedaço disso já consigo experimentar de verdade?

Na primeira parte, contei a proposta da **Dolores**: desenvolver com apoio de IA, preservar o trabalho e conseguir retomar uma experiência sem depender apenas da memória de quem estava na frente da tela. Agora, uma parte dessa proposta começou a ganhar um caminho concreto.

## A continuidade precisa de chão

A visão da Dolores vai além de um ambiente de testes. Ela reúne desenvolvimento, conhecimento, memória e participação humana nas decisões. Algumas dessas frentes ainda são planejamento. Por isso, prefiro acompanhar os ensaios que consigo descrever, sem tratar toda a visão como produto pronto.

Um desses ensaios está no **The Cradle**, seu componente de laboratório. A ideia é preparar uma cópia de trabalho, guardar o necessário para transportá-la e verificar se ela consegue continuar em outro lugar.

Na demonstração documentada, uma pequena aplicação Python conversou com Redis. O contador chegou a 1; depois de uma cópia restaurada, avançou para 2. É simples de propósito: antes de colocar uma aplicação maior nesse fluxo, vale entender exatamente o que foi preservado.

## Da sequência de comandos para uma interface

A etapa seguinte trouxe uma interface local ligada aos fluxos reais de preparação e ao ensaio controlado de Python com Redis. Já existe uma ponte entre escolher um pacote, preparar um novo destino e autorizar esse teste.

As etapas de revisão, QA, segurança, homologação e produção também aparecem nos modelos de fluxo. Isso ajuda a desenhar o processo, mas ainda não significa que toda essa esteira tenha execução implementada. Desenhar um caminho e conseguir percorrê-lo são etapas diferentes do desenvolvimento.

## O próximo passo também conta

Os registros consultados mostram testes de integração e ajustes de uso, com revisão visual pelo usuário ainda em andamento naquele momento. A tarefa agora é tornar a experiência mais consistente, mantendo claras as ações e o destino dos dados.

O que me interessa nessa evolução é poder experimentar e voltar ao trabalho sabendo o que aconteceu. Menos tempo reconstruindo contexto; mais tempo entendendo o próximo passo.

O [primeiro capítulo do The Cradle]({{ '/diario/the-cradle-laboratorio-portatil/' | relative_url }}) conta esse ensaio com mais detalhes.

*Leitura dos registros do projeto e da documentação local em 03/12/2026. O laboratório segue em desenvolvimento.*
