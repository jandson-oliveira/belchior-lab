> Registro histórico dos testes anteriores à publicação. Em 30/11/2026, o responsável autorizou publicar as melhorias aprovadas e a newsletter em https://belchior.is-a.dev/. Esta versão inclui a integração ativa; as referências abaixo a trabalho somente local descrevem a etapa de homologação.

# Revisão final do Belchior Lab — 30/11/2026

## Parecer

A implementação local está pronta para homologação. A última revisão não encontrou novos bloqueios nas páginas ou nos recursos locais. Foram conferidos o HTML das 16 rotas, 49 recursos locais, testes de comportamento e telas representativas no Chrome em desktop e emulação móvel de 400 × 816 pixels. Isso não equivale a garantir todos os aparelhos, leitores de tela ou serviços externos.

Branch: `codex/fundo-dejavu`. HEAD: `fc7a102`. As alterações permanecem locais e sem commit nesta etapa. Nenhum push, merge ou deploy foi realizado. Domínio, DNS e site público permanecem sem alterações por esta revisão.

## Resultado dos testes

- Build Jekyll mais recente: sucesso; 21,971 segundos de geração, além da inicialização do Docker.
- Auditoria HTTP/HTML: 16 páginas e 49 recursos locais, sem erros ou avisos locais detectados. Inclui imagens, scripts, estilos/imports, âncoras verificáveis, IDs duplicados, links aninhados, alt, título, descrição, idioma, viewport e atalho para o conteúdo.
- Oito testes de contrato passaram: cinco do player e três de busca/paginação/pasta vazia.
- Seis cenários Liquid/Jekyll da newsletter passaram, sem inscrições de rede feitas pelo teste automatizado.
- Quatro links oficiais de álbuns do Spotify responderam HTTP 200.
- Sintaxe dos arquivos JavaScript verificada na etapa anterior; não houve mudança nesses scripts desde então. `git diff --check` passou.
- Artigos em `_posts`, configuração Jekyll, Pages CMS, categorias musicais e logotipo preservados. Foi acrescentado somente `_data/newsletter.yml` para o serviço de newsletter.

## Revisão no navegador

Foi possível usar CUA no Chrome nativo, embora o acesso direto ao navegador interno continue indisponível.

Desktop, zoom 100%, janela de 1280 × 1025 pixels incluindo a interface do Chrome: Home, Diário, Sobre, matéria Cartola, Música e apresentação Revarie Flags. Nas regiões observadas, os títulos, as capas e os blocos de leitura estavam alinhados e sem sobreposição aparente.

Emulação Responsive do Chrome a 400 × 816 pixels: Cartola, newsletter na Home, Diário e Música. O formulário empilhou campo e botão; a saudação manteve as aspas e a posição; a vitrola ficou inteira; o player oficial e as capas permaneceram visíveis. Não foi feita uma medição programática de overflow ou uma matriz de todos os tamanhos.

Teclado: Tab revelou o link “Pular para o conteúdo” na apresentação Revarie Flags; Enter levou ao `main#conteudo`.

Spotify real: a API mostrou “Spotify pronto”; o controle local iniciou o player oficial, mudou para Pausar e o progresso foi observado em 0:04 de 0:29. O vinil mudou de posição. O comando de pausa retornou “Reprodução pausada no Spotify” e “Vinil em repouso”. Selecionar Cartola atualizou título e iframe sem iniciar a reprodução. A sessão foi deixada pausada. A revisão observou o estado do player, sem gravação ou avaliação acústica da saída.

O console visível do Spotify apresentou avisos de precedência allow/allowfullscreen e PlayReady da integração externa. O player iniciou e pausou apesar desses avisos; eles não foram tratados como falhas do código local.

As capturas foram exibidas no chat pela ferramenta CUA. Não foram gravados novos arquivos PNG de captura nesta revisão. Evidências estruturadas em `revisao-browser.json`.

## Ajustes já concluídos

- Fundos e identidade editorial aplicados à Home, Diário, Sobre, artigos e apresentações de projetos.
- Barra superior com a cor e textura aprovadas.
- Capas nos cards, com imagem K8s retrô aprovada e ilustrações por tema.
- Cartola, apresentações Revarie/Flags e relato K3s harmonizados, preservando seus textos.
- Menus duplicados corrigidos e link público 404 do Revarie Flags substituído pelo acompanhamento no Diário, com autorização expressa do usuário. Aplicativos e outros repositórios não foram modificados.
- Contrastes ajustados nos cards da Home: etiqueta amarela 4,78:1, resumo amarelo 5,36:1 e texto creme em terracota 4,73:1, calculados para essas cores sólidas.
- Atalhos para conteúdo nas 16 rotas.
- Frase do Diário mantida no local aprovado; frase original da Música preservada.

## Newsletter

O painel Buttondown foi configurado com “Correspondências do Lab”, descrição editorial, autor Belchior Lab, cor terracota, Português (Brasil) e America/Sao_Paulo. O painel confirmou plano Free e nenhuma fatura; não foi contratado complemento pago, RSS ou automação.

A Home local envia um formulário HTML nativo para o endpoint público da conta `jandson`, sem API privada no site. E-mail e concordância são obrigatórios. A validação nativa bloqueou campo vazio e concordância não marcada no navegador real.

O usuário autorizou seu próprio endereço de teste. O serviço mostrou envio de confirmação; depois o usuário informou que estava tudo certo. A mensagem de boas-vindas de Belchior Lab também foi observada na lista de mensagens, sem abrir o conteúdo nesta revisão. Não foi enviada campanha editorial pelo agente.

O cancelamento da newsletter não foi executado no endereço do responsável; essa checagem operacional específica permanece sem evidência de execução. Isso não deve ser confundido com a confirmação já concluída. O rascunho da primeira carta está preparado, sem envio ou agendamento.

A newsletter permanece ativa somente na prévia/checkout local, até a publicação do site ser expressamente autorizada.

## Pontos não bloqueantes e limites

- LinkedIn respondeu 999 e as fontes Fundação Joaquim Nabuco e USP/Portal Latinoamericano excederam o tempo na checagem automatizada. Não se afirma que estejam quebradas; não foram removidas por falhas inconclusivas de acesso automatizado.
- Cancelamento: conferir no serviço antes de considerar encerrado o teste completo do ciclo da newsletter; a inscrição do responsável foi preservada nesta revisão.
- Emulação móvel não substitui testes em aparelho físico. Acessibilidade completa, leitor de tela e contraste de todos os estados não foram certificados.
- As pastas musicais sem artigos têm estado vazio intencional e continuam prontas para preenchimento automático pelo conteúdo/CMS.
- O plano gratuito da newsletter tem limite de assinantes; antes de crescer a lista, revisar os limites, sem ativar cobrança automaticamente.

Não recomendo adicionar novas funcionalidades para encerrar esta entrega. O próximo passo é sua homologação da versão local; qualquer publicação continua dependendo de autorização.

## Evidências

- `auditoria.json`: 16 rotas, 49 recursos, status HTTP e links externos.
- `revisao-browser.json`: regiões e comportamentos efetivamente observados no Chrome.
- `spotify-links.json`: links dos álbuns oficiais.
- `acabamento.json`: conferências de estilos, capas e frases.
- `../newsletter/STATUS.md` e `../newsletter/testes-liquid.json`: configuração e testes da newsletter.
- `../newsletter/PRIMEIRA-CARTA.md`: rascunho não enviado.
- `tools/audit-site.py`, `tools/check-newsletter.ps1`, `tools/player-contract.test.cjs` e `tools/library-contract.test.cjs`: verificações reproduzíveis.

Prévia local: http://127.0.0.1:4177/belchior-lab/
