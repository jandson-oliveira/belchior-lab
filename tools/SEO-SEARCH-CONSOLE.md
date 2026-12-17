# Belchior Lab — SEO, descoberta de artigos e crescimento (fase 1)

**Site:** https://belchior.is-a.dev/  
**Plataforma:** GitHub Pages + Jekyll + Pages CMS  
**Custo adicional:** nenhum.

## Entregue nesta fase
- `sitemap.xml` dinâmico com páginas públicas e posts do Jekyll, excluindo páginas de prévia.
- `robots.txt` anunciando o sitemap; não impede a leitura do `noindex` das prévias.
- `feed.xml` (RSS) atualizado com os 20 posts mais recentes.
- URLs canônicas, Open Graph e Twitter cards em páginas públicas e artigos.
- Dados estruturados `WebSite` na home e `BlogPosting` nos artigos, com título, autoria, data e imagem.
- Bloco de leitura relacionada e convite à Carta do Lab ao fim de cada artigo (sem alterar o conteúdo editorial).
- Imagens de compartilhamento são as imagens já presentes no repositório. O artigo dos Bee Gees usa a capa AVIF aprovada; **testar prévia no LinkedIn** antes de divulgar o link, pois o suporte de AVIF em bots externos pode variar.

## Verificações após publicação
1. Abrir `https://belchior.is-a.dev/robots.txt` — deve apontar para `https://belchior.is-a.dev/sitemap.xml`.
2. Abrir `https://belchior.is-a.dev/sitemap.xml` — páginas de `/previews/` NÃO devem aparecer; posts em `/diario/` devem aparecer.
3. Abrir `https://belchior.is-a.dev/feed.xml` — devem estar listadas publicações reais.
4. Abrir artigo `/diario/bee-gees-e-a-memoria-de-um-domingo/`. Na fonte da página, conferir `rel="canonical"`, `og:image`, `"@type": "BlogPosting"`, nome do autor e data.
5. Conferir `Continue a leitura` e o link `Quero receber a Carta do Lab` no fim do artigo.
6. Conferir que a home, a vitrola, o Spotify, os formulários e os caminhos existentes continuam funcionando.
7. Verificar no celular se os cartões no final dos artigos não provocam rolagem horizontal.

## Etapa com autenticação do proprietário: Google Search Console
Não tentar inserir uma propriedade sem a conta Google do proprietário. Não solicitar senha, token de API nem credenciais.

1. Entrar em https://search.google.com/search-console/ com a conta Google desejada.
2. Adicionar **propriedade do tipo Prefixo do URL**: `https://belchior.is-a.dev/`. Essa opção é preferível aqui porque o domínio `is-a.dev` é gerido por terceiros, e uma propriedade do tipo Domínio pode exigir alteração de DNS.
3. Escolher verificação por **tag HTML** (ou arquivo HTML). Caso escolha tag HTML, fornecer **somente** o valor da tag de verificação, para ser adicionado à `<head>` da home via uma alteração específica. Não compartilhar credenciais.
4. Depois de verificar a propriedade, abrir **Indexação → Sitemaps** e informar `sitemap.xml`.
5. Abrir **Inspeção de URL** e solicitar indexação primeiro da home, da biblioteca de música e de dois artigos relevantes. Isso não garante indexação imediata.
6. Acompanhar erros de rastreamento, páginas indexadas, consultas e cliques. Registrar linha de base e reavaliar em 30 dias.

## Conferir divulgação
- Testar as prévias dos links em https://www.linkedin.com/post-inspector/.
- Se uma capa não aparecer, publicar imagem de compartilhamento JPG/PNG dedicada e apontar `social_image` na frente do post. O arquivo deve existir no GitHub antes de referenciá-lo.
- Usar posts nas redes com links diretos para o artigo, em vez de apenas o link da home.
- Manter a Carta do Lab como boletim editorial preparado pelo responsável, não uma notificação automática a cada publicação.

## Medidas que importam
**Search Console:** impressões, cliques, CTR, consultas, URLs indexadas e erros de cobertura.  
**Cloudflare Web Analytics:** visitas e páginas mais acessadas (já configurado).  
**Buttondown:** assinaturas confirmadas e desempenho das cartas (serviço já conectado).

Não declarar crescimento de visitas, inscritos ou indexação antes de observar dados reais. Não usar anúncios pagos, não alterar DNS nem o tema aprovado nesta fase.

## Referências oficiais
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/appearance/structured-data/article
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
