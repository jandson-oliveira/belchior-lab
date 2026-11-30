# Relatório Codex — Música & Déjà-vus V4

> Registro histórico da etapa inicial V4. A Home, o Diário, Sobre e os estilos compartilhados evoluíram posteriormente por solicitação do usuário; as afirmações abaixo sobre arquivos preservados referem-se àquela etapa. Para o estado atual, consulte [a revisão geral do site](evidencias/revisao-site/RELATORIO-REVISAO-SITE.md).

Data: 30/11/2026 (America/Sao_Paulo). Repositório: `E:\Projetos\Belchior-Lab`.
Branch local: `codex/musica-fidelidade-mockup`. Base: `747ee3a46b340a49fd609ce4f87dddeafb09bf68` (`main` e `origin/main`; SHA da main remota confirmado por leitura).

## Resultado para homologação

A prévia foi implementada em `previews/musica-v4/index.html`, com assets próprios, conteúdo Jekyll e integração Spotify real. O resultado é local e revisável. Nenhuma rota pública foi substituída, nenhum PR foi aberto e não houve push, merge ou deploy.

A composição foi comparada no navegador com a imagem encontrada em Downloads. Há diferenças de ilustração, perspectiva e controles descritas abaixo; não se declara igualdade de pixels nem aprovação visual em nome do usuário.

## Referências disponíveis e ausentes

A missão foi lida integralmente em `C:\Users\SuporteAdmin\Downloads\MISSAO_CODEX_BELCHIOR_LAB.md`.

A pasta `.codex-references` não existia. Não foram encontrados os arquivos:

- `REFERENCIA_MOCKUP_APROVADO.png`;
- `CAPTURA_ATUAL_V3_TOPO.png`;
- `CAPTURA_ATUAL_V3_BIBLIOTECA.png`.

Foi encontrada e inspecionada `C:\Users\SuporteAdmin\Downloads\Belchior Lab_ Música & Déjà-vus.png` (1218 × 1292). Sua composição corresponde à descrição: hero, vitrola, painel, estante, memórias e citação. Foi usada como referência substituta. Essa imagem termina na citação e não contém a biblioteca; a biblioteca foi reconstruída a partir dos requisitos escritos e do conteúdo real. Não há como certificar que essa imagem seja uma versão final mais completa que os arquivos ausentes.

O comparativo lado a lado está em `_qa/site/comparativo-v4.html` e a captura em `_qa/comparativo-desktop.jpg`, ambos ignorados pelo Git. Nenhuma imagem do mockup foi adicionada ao versionamento nem usada como fundo da página.

## Auditoria e preservação

O estado inicial foi `## main...origin/main`, sem alterações locais. O remoto é `https://github.com/jandson-oliveira/belchior-lab.git`. Havia somente a branch local main; as referências remotas incluíam as iterações de biblioteca, vitrola/Spotify, V3 e prévia editorial. A nova branch foi criada diretamente da main limpa, sem force checkout, stash ou descarte.

O site usa Jekyll/Liquid, Markdown, páginas HTML, `relative_url`, baseurl `/belchior-lab`, posts em `_posts`, categorias em `_data/music_folders.yml` e Pages CMS em `.pages.yml`. A matéria de Cartola é uma página estática; por isso continua sendo somada aos posts da pasta Samba de raiz.

Na V3, a vitrola era um SVG simplificado, o retrato vinha de uma ilustração retangular, a biblioteca dependia de URLs externas e o progresso inicial exibia 0:00 sem estado real. A V4 reutiliza o modelo de conteúdo e a abordagem da API, corrigindo esses pontos em arquivos novos.

A fonte preexistente foi comparada byte a byte com uma cópia da main. Também foram compiladas main e V4, e dez saídas HTML protegidas ficaram idênticas: home, música publicada, quatro pastas, matéria Cartola, artigo Belchior e prévias V2/V3. Evidência: `evidencias/musica-v4/regressoes-main.json`.

Não foram alterados `index.html`, `musica/index.html`, `_config.yml`, `.pages.yml`, `assets/belchior-logo.svg`, posts, layouts, categorias existentes, domínio, DNS ou CNAME. Os diretórios dos projetos e os demais repositórios não foram modificados.

## Implementação e diferenças visuais

| Elemento | Implementação V4 e comparação |
| --- | --- |
| Cabeçalho | Verde petróleo, navegação real, item ativo terracota e logotipo SVG existente intacto. O desenho de rosto do mockup não substitui o bigode/código aprovado existente. |
| Hero | Título editorial em serifada, subtítulo terracota, papel texturizado, sol, cidade, pássaros e retrato original de Belchior com transparência. O desenho e o enquadramento não são os mesmos pixels da referência. |
| Cena da vitrola | Arte raster original com madeira, sulcos, reflexos, metal, planta pendente, capas e caneca. Cena e painel ficam alinhados no desktop. A perspectiva é mais frontal/superior e o braço fica estacionado à direita, diferente do braço diagonal do mockup. |
| Vinil | Camada circular da própria arte, girando em 10 segundos somente com estado explícito de reprodução real; braço, gabinete, LPs, planta e caneca permanecem fixos. |
| Painel | Mantém a hierarquia visual creme/terracota e usa álbuns reais. O iframe oficial ocupa espaço visível, causando uma composição diferente dos controles fictícios desenhados no mockup. |
| Trocar disco | Faixa petróleo com quatro álbuns existentes, artes editoriais distintas, seleção destacada, rolagem horizontal e botões operantes. As setas da estante apenas rolam; os controles do painel dizem “álbum”, sem confundir com faixas. |
| Memórias | Três cards com panoramas locais: cidade ao entardecer, caneca/LPs e banco/bicicleta. As primeiras artes quadradas cortavam detalhes; foram substituídas por panoramas após inspeção real. |
| Citação | Texto fornecido no mockup, sem autoria inventada; faixa terracota com bordas de pincel reconstruídas em SVG. |
| Biblioteca | Quatro pastas em 2×2 no desktop/tablet, com imagem lateral, título antes dos artigos, descrição, contador e CTA. No celular ficam em uma coluna. Contagens reais: 1, 1, 0, 0. Não há seção repetida de artigos abaixo. |
| Responsividade | Desktop lado a lado; tablet e celular empilham a cena e o painel para evitar vazio sob a vitrola. O retrato foi afastado do texto no celular e sua camada contida para eliminar excesso lateral de 3 px. |

As artes são reconstruções próprias, não recortes do mockup. Não foi atribuído um percentual artificial de “fidelidade”. A homologação visual final depende do usuário, sobretudo porque faltam as referências nomeadas e a imagem da biblioteca.

## Spotify: comportamento verificado

Os quatro IDs existentes foram preservados e conferidos nas páginas oficiais: [Alucinação](https://open.spotify.com/album/2AwtTIdUFaUl69alioeFut), [Cartola (1976)](https://open.spotify.com/album/1I9bhj5qpHvIBIPWXZUXAt), [Verde Que Te Quero Rosa](https://open.spotify.com/album/4eg7RnkSQfHphqQKK6x0UT) e [Belchior](https://open.spotify.com/album/33QkfOhtj0BGPEy05vAcdy).

A integração usa `createController`, `ready`, `loadEntity`, `play`, `pause` e `playback_update`. A API documenta estado e posição, mas não oferece métodos para favoritos, shuffle, repeat ou volume nesta interface. Esses botões locais foram omitidos; as opções oficiais permanecem no iframe. Fonte: [referência oficial IFrame API](https://developer.spotify.com/documentation/embeds/references/iframe-api).

Resultados observados no navegador real:

- O play local iniciou a prévia oficial de Alucinação; estado recebido em 0:13 de 0:29, vinil `running`, duração CSS `10s`.
- O play dentro do próprio Spotify também sincronizou a página; nova observação em 0:14 de 0:29.
- Pause local e pausa dentro do Spotify pararam o vinil; estado observado `paused`.
- Os quatro discos atualizaram título, link, seleção e URL do iframe, sem disparar reprodução na troca.
- O progresso fica oculto até chegar duração/posição válidas. Não há cronômetro, porcentagem ou avanço por timer local.
- Carregamento/buffering não faz o disco girar. Sem API, o controle local fica desabilitado, o progresso é ocultado e permanecem iframe e link oficial.
- O iframe não fica dentro de details, não é escondido durante a música e conserva sua interface e marca.

Foi validada reprodução de prévia disponibilizada pelo Spotify, não reprodução integral com conta Premium. Disponibilidade, duração e catálogo dependem do Spotify, navegador, região e acesso do visitante. Nenhum login ou credencial foi solicitado.

O link externo teve href e destino oficial conferidos; o clique foi executado, mas a abertura final fora do navegador de testes não foi confirmada. Não se afirma homologação de aplicativo externo.

## Testes e evidências

| Verificação | Resultado |
| --- | --- |
| Build Jekyll 3.10.0 | PASSOU. Último build registrado em `jekyll-build.txt`. |
| Caminhos Liquid/baseurl e assets | PASSOU. Nenhuma tag Liquid residual; assets locais e destinos encontrados. |
| HTTP real local | PASSOU: 23 URLs com HTTP 200, incluindo páginas, CSS/JS e imagens. |
| Conteúdo preexistente | PASSOU: comparação da fonte e de dez saídas HTML com main. |
| Quatro seleções de álbum | PASSOU no iframe real, sem autoplay na seleção. |
| Reprodução/pausa reais | PASSOU para prévia oficial de Alucinação, por controle local e nativo. |
| Rolagem da estante | PASSOU em mobile: scrollLeft de 3 para 265, mantendo Alucinação selecionado. |
| Teclado | PASSOU: Enter selecionou Cartola, manteve foco no disco e não iniciou áudio; o link de salto levou o foco a MAIN#conteudo. Links e campo de busca operantes. |
| Pastas | PASSOU: quatro destinos abertos no navegador, artigos e estados vazios corretos. |
| Artigos | PASSOU: Belchior e Cartola abertos pelos links existentes. |
| Busca | PASSOU: termo inexistente mostra mensagem e oculta artigo; “bélchior” encontra Belchior. |
| Paginação | PASSOU em fixture isolada com dez itens sintéticos: 8/2, anterior/próxima, filtro retorna uma ocorrência e oculta paginação. O conteúdo real tem um artigo por pasta preenchida, portanto não exibe paginação desnecessária. |
| Fallback por bloqueio da API | PASSOU em fixture CSP local: iframe oficial, link, play desabilitado e vinil parado. |
| Scripts bloqueados | PASSOU no cenário CSP: todos os botões começam desabilitados e os links permanecem no HTML. `noscript` foi revisado na fonte; não equivale a um teste com JavaScript desativado nas configurações do navegador. |
| Contrato da integração | PASSOU: 5 testes Node cobrindo estado incompleto, buffering, pausa/troca, erro, timeout tardio e estante sem autoplay. API simulada apenas nesses testes, separada da validação de áudio real. |
| Console da V4 | PASSOU: nenhum erro ou warning na inspeção final da página normal. O bloqueio CSP dos testes de fallback é intencional e separado. |
| Movimento reduzido | Regra CSS desativa animação; caminho de rolagem sem movimento suave verificado no teste de contrato. Emulação da preferência do sistema em navegador não realizada. |
| Leitor de tela / hardware | Não testados com NVDA/VoiceOver, aparelho físico, Safari ou Firefox. |
| Reprodução integral / Premium | Não testada. |

O primeiro build falhou por falta de `kramdown-parser-gfm`; a dependência foi instalada somente no runtime de QA e os builds seguintes passaram. Ruby/Jekyll não estavam no Windows nem no Ubuntu disponível. Foi usado Docker isolado, sem alterar o sistema ou a configuração de produção.

Resoluções medidas no navegador Chromium integrado:

| Viewport solicitado | Largura útil / scrollWidth | Imagens locais |
| --- | --- | --- |
| 1440×900 | 1425 / 1425 | Todas carregadas |
| 1280×800 | 1265 / 1265 | Todas carregadas |
| 768×1024 | 753 / 753 | Todas carregadas |
| 390×844 | 375 / 375 | Todas carregadas |

A diferença de 15 px é a barra vertical do navegador. Não houve rolagem horizontal. As capturas são JPEGs completos reais; o player mobile também possui uma captura de viewport específica, pois o iframe fora da área visível pode ficar vazio em uma captura longa antes da pintura. A captura longa mobile traz o link de salto visível no estado de foco produzido durante a captura; a imagem específica do player mostra a interface sem essa sobreposição. Os JPEGs não foram retocados.

## Capturas

Desktop 1440×900:

![V4 desktop](evidencias/musica-v4/desktop-1440x900.jpg)

Desktop 1280×800:

![V4 desktop 1280](evidencias/musica-v4/desktop-1280x800.jpg)

Tablet 768×1024:

![V4 tablet](evidencias/musica-v4/tablet-768x1024.jpg)

Celular 390×844:

![V4 celular](evidencias/musica-v4/mobile-390x844.jpg)

Player oficial visível no celular:

![Spotify mobile](evidencias/musica-v4/mobile-spotify.jpg)

Reprodução e pausa reais:

![Reprodução real](evidencias/musica-v4/spotify-reproduzindo.jpg)
![Pausa real](evidencias/musica-v4/spotify-pausado.jpg)

Fallback com API bloqueada em cenário isolado:

![Fallback](evidencias/musica-v4/spotify-fallback.jpg)

Dados verificáveis: `verificacao-estatica.json`, `http-local.json`, `regressoes-main.json`, `contrato-player.txt`, `jekyll-build.txt` e `navegador.json`, todos em `evidencias/musica-v4/`.

## Acessibilidade e origem dos assets

Há HTML semântico, um h1, hierarquia de headings, nav nomeada, link de salto, foco visível, botões nativos, aria-label, aria-pressed, região de status, estados disabled e texto alternativo. O destino de salto recebeu tabindex=-1 para permitir foco no main. Não há sliders decorativos, duração fictícia ou instruções de implementação no fluxo principal.

Oito artes raster foram geradas com a ferramenta imagegen integrada e otimizadas em WebP. Os prompts completos, caminhos e origem constam em `assets/music-v4/ORIGEM-DAS-ARTES.md`. Não foram usadas fotos externas, licenças Commons presumidas ou URLs de imagens inventadas. O logotipo existente foi preservado byte a byte. Os retratos são ilustrações e não registros documentais; as artes editoriais dos discos não são capas oficiais, distinção informada na página.

Capas oficiais e áudio ficam exclusivamente no iframe. A implementação não baixa música, não armazena MP3, não altera capas do Spotify nem remove sua marca. Foram consultados os [termos do widget](https://developer.spotify.com/documentation/embeds/terms) e as [diretrizes de apresentação](https://developer.spotify.com/documentation/design). Este relatório registra a origem técnica; não certifica titularidade jurídica de retratos, exclusividade de artes de IA ou uma licença autoral que não tenha sido fornecida.

## Arquivos adicionados

- `previews/musica-v4/index.html`;
- `assets/music-v4.css` e `assets/music-v4-player.js`;
- `assets/music-v4/`: oito WebP, duas texturas SVG e registro de origem;
- `_data/music_v4_albums.yml`;
- `_includes/music-library-v4.html`;
- `tools/build-musica-v4.ps1`, `preview-musica-v4.ps1`, `jekyll-local.yml`, `verify-musica-v4.mjs`, `check-local-http.mjs`, `player-contract.test.cjs`;
- `.gitignore` para runtime/build/referências locais;
- `evidencias/musica-v4/` e este relatório.

O runtime, os builds, fixtures sintéticas, PNGs originais de geração e comparativos com o mockup não entram no commit.

## Execução local

Requisitos: Docker Desktop em execução, Node.js e Python 3. Não exige conta paga, chave de API, pipeline ou serviço novo.

No PowerShell, a partir de `E:\Projetos\Belchior-Lab`:

```powershell
.\tools\build-musica-v4.ps1
.\tools\preview-musica-v4.ps1 -SkipBuild
```

Abrir [prévia local V4](http://127.0.0.1:4176/belchior-lab/previews/musica-v4/). Ctrl+C encerra o servidor. A base path é a mesma do GitHub Pages.

O build fixa a imagem Ruby por digest e Jekyll 3.10.0. Gems e saída ficam em `_qa`; o checkout é montado somente para leitura no contêiner. `tools/jekyll-local.yml` apenas exclui ferramentas/evidências do build de QA, preservando `_config.yml`.

Verificações reproduzíveis:

```powershell
node --test tools/player-contract.test.cjs
node tools/verify-musica-v4.mjs
node tools/check-local-http.mjs
```

O verificador de preservação usa a cópia `_qa/baseline-source` criada nesta execução com `git archive main`; essa cópia não é versionada. Em outro checkout, recriá-la antes de executar esse verificador. O teste HTTP exige o servidor local na porta 4176.

## Riscos, pendências e rollback

A referência nomeada da biblioteca continua ausente. A aprovação visual deve considerar as ilustrações próprias, o braço estacionado, o player oficial visível, os álbuns reais e a disposição responsiva. Não foi feita validação universal de navegadores, conta Premium, dispositivos físicos ou parecer jurídico. A dependência externa de reprodução continua sendo o Spotify; o fallback não promete áudio quando o serviço ou a conexão falham.

O servidor desta sessão é temporário. Pode ser iniciado novamente pelo script de prévia. Não há processo de publicação automático.

Rollback local: como só foram adicionados arquivos isolados, voltar à branch main quando a árvore estiver limpa retoma a situação anterior. A main permanece no SHA de base. Se a branch for descartada posteriormente, conservar primeiro o relatório/evidências desejados. Nenhum rollback de produção é necessário.

Aguardando aprovação para publicar — nenhum merge ou deploy realizado
