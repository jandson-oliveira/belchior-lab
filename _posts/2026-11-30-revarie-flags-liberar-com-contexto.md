---
title: "Revarie Flags — Parte 1: publicar o código é só uma parte da mudança"
permalink: /diario/revarie-flags-liberar-com-contexto/
series: revarie-flags
series_title: Revarie Flags
series_part: 1
date: 2026-11-30 11:40:00 -0300
category: tecnologia
author: Jandson Mendes
description: "Feature flags, ambientes e liberação gradual: como o Revarie Flags organiza a decisão sobre quando uma funcionalidade deve aparecer."
cover: /assets/articles/feature-flags-retro.jpg
cover_alt: "Pôster retrô com bandeira e chave de ativação, em azul-petróleo, creme e terracota."
image_credit: "Ilustração editorial gerada por IA para o Belchior Lab; não é captura do Revarie Flags."
---

O código pode estar publicado sem que uma funcionalidade precise aparecer para todo mundo ao mesmo tempo. Entre colocar uma versão no ambiente e decidir quem recebe determinada mudança, existe um espaço de controle. É nesse espaço que entra o **Revarie Flags**.

A proposta do projeto é trabalhar com feature flags: configurações que ajudam a decidir se uma funcionalidade fica ativa em determinado contexto. Seus documentos registram a evolução de um protótipo de flags booleanas para etapas com percentuais, ambientes, permissões e observabilidade.

## Um interruptor que precisa de contexto

Uma flag booleana começa com uma pergunta simples: está ligada ou desligada? Mas o cenário muda quando há projetos, organizações e ambientes diferentes. Uma funcionalidade pode estar em avaliação num ambiente e ainda não fazer parte de outro.

O guia do painel multiempresa descreve essa organização por organização, projeto e ambiente, com funções distintas para consulta e administração. O controle da flag deixa de ser apenas um botão e passa a ter um contexto operacional.

O documento apresenta esse painel como etapa de laboratório. Suas limitações de autenticação e implantação não devem ser confundidas com uma solução pública de produção já certificada.

## Liberação gradual não é um sorteio a cada acesso

No estágio de rollout percentual, a documentação descreve uma avaliação estável pelo par formado pela flag e pelo identificador do usuário. A intenção é evitar que a mesma pessoa entre e saia do grupo a cada consulta apenas por um novo sorteio.

Há outra distinção importante: **um percentual de amostragem não garante uma contagem exata de pessoas**. Em grupos pequenos, os resultados podem se afastar bastante da proporção que alguém imaginou ao olhar o número no painel.

Desligar uma flag também não desfaz, por si só, uma migração de banco ou qualquer efeito que uma funcionalidade já tenha produzido. A decisão de liberação precisa fazer parte do desenho da aplicação.

## Quem alterou, em qual ambiente?

Os guias de evolução descrevem auditoria, perfis de acesso e gestão de chaves usadas nas avaliações. Esses temas ajudam a responder perguntas que um interruptor isolado não resolve: quem pode mudar a configuração, onde ela vale e como investigar uma alteração.

A documentação preserva estágios antigos e etapas posteriores. O roadmap inicial, por exemplo, ainda lista como futuras algumas capacidades que aparecem em guias seguintes. Para contar a trajetória com precisão, é necessário ler esses documentos em conjunto, sem tomar uma lista histórica como retrato completo da versão atual.

## A plataforma também precisa ser observada

A etapa de observabilidade distingue um processo capaz de responder de uma API pronta para conversar com o banco. Os documentos também descrevem métricas agregadas e registros de requisições. Isso permite discutir o serviço de flags como parte da operação, não só como um painel de configuração.

Métricas de processo não significam, automaticamente, histórico durável, alertas ou um sistema completo de monitoramento. Os próprios guias delimitam esses pontos.

## Um papel diferente do Revarie

Os dois projetos se aproximam pela preocupação com mudanças, mas resolvem perguntas diferentes. O **Revarie Flags** trata da configuração e da liberação de funcionalidades. O **Revarie** organiza sinais e evidências para investigação de incidentes Kubernetes. Esta leitura não afirma uma integração operacional entre eles.

O interesse do Flags está em tornar a liberação uma decisão acompanhável. Publicar uma versão abre uma possibilidade; entender quando, onde e para quem ativá-la é outro trabalho.

### Base desta leitura

Documentação local consultada em 30/11/2026: `README.md`, `docs/ROADMAP.md`, `docs/ROLLOUT-MVP02.md`, `docs/MVP07-GUIA.md`, `docs/MVP08-OBSERVABILITY.md` e trechos do guia de implantação privada `docs/MVP09-PRIVATE-DEPLOY.md`. Os documentos descrevem etapas de evolução, sem nova homologação nesta rodada. Dados de acesso, endereços de infraestrutura e instruções operacionais internas não foram reproduzidos.

Continue na [apresentação do Revarie Flags]({{ '/projetos/revarie-flags/' | relative_url }}) ou leia sobre [investigação com Revarie]({{ '/diario/revarie-investigar-antes-de-agir/' | relative_url }}).

*Pesquisa e redação assistidas por IA, com base na documentação indicada.*
