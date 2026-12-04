---
title: "O site ficou pronto antes do domínio — e isso foi uma boa ideia"
date: 2026-11-29
category: tecnologia
cover: /assets/articles/publicacao-v2.jpg
cover_alt: "Mesa de trabalho ao entardecer com computador e anotações sobre a publicação de um site."
image_credit: "Ilustração editorial gerada por IA para o Belchior Lab."
description: "GitHub Pages, Jekyll, DNS e um Pull Request: como colocar um laboratório no ar sem esperar por um endereço personalizado."
---

Tem coisa que a gente aprende justamente quando resolve **não esperar pelo cenário perfeito**. Um exemplo é este próprio site: o Belchior Lab já estava funcionando enquanto o endereço `belchior.is-a.dev` ainda era só uma solicitação.

É uma boa lembrança de que **publicar** e **registrar um domínio** são problemas diferentes. E que dá para resolver um sem travar o outro.

## Primeiro, o site. Depois, o endereço bonito.

O ponto de partida foi um repositório público no GitHub, com HTML, CSS e uma identidade visual própria. O **GitHub Pages** passou a servir os arquivos em:

[https://jandson-oliveira.github.io/belchior-lab/](https://jandson-oliveira.github.io/belchior-lab/)

Sem contratar servidor e sem precisar deixar um computador ligado. Para esse portal estático, o Pages atende bem à proposta.

Depois veio a parte editorial: usamos **Jekyll** para transformar arquivos Markdown em artigos, e o **Pages CMS** para facilitar a publicação. Um artigo novo vira um arquivo na pasta `_posts`; o Jekyll organiza o conteúdo e gera a página.

## Mas afinal, o que o DNS faz?

Pense no domínio como o endereço de uma casa e na hospedagem como o lugar onde a casa realmente está. O **DNS** ajuda o navegador a encontrar o destino correto.

Para solicitar `belchior.is-a.dev`, preparamos um arquivo JSON no repositório de registro do serviço. O trecho principal é simples:

```json
{
  "records": {
    "CNAME": "jandson-oliveira.github.io"
  }
}
```

O registro `CNAME` aponta o nome desejado para a hospedagem do GitHub Pages. Ele **não publica o site sozinho**, nem garante que o domínio já esteja liberado.

A solicitação foi aberta como [Pull Request #63510](https://github.com/is-a-dev/register/pull/63510). No momento deste relato, **o pedido ainda aguarda a avaliação dos responsáveis**. É importante não anunciar o novo endereço como ativo antes da aprovação.

## Um detalhe que merece atenção: o caminho das páginas

Hoje o portal vive sob `/belchior-lab/`. O Jekyll sabe disso porque existe a configuração:

```yaml
url: "https://jandson-oliveira.github.io"
baseurl: "/belchior-lab"
```

Se o domínio personalizado for aprovado, a raiz do site poderá mudar. Aí precisaremos revisar `url`, `baseurl`, os caminhos das imagens e a configuração do CMS **em conjunto**.

Mudar esses campos cedo demais pode quebrar links de um site que já funciona. Em tecnologia, às vezes o trabalho mais inteligente é **não mexer** até chegar a hora certa.

## O que vale levar para outros projetos

- **Publique algo funcional primeiro.** A infraestrutura perfeita pode chegar depois.
- **Separe hospedagem de domínio.** Um site pode estar no ar sem ter um endereço personalizado.
- **Use versionamento.** Cada mudança fica registrada e pode ser auditada.
- **Teste links e imagens.** Um deploy bem-sucedido não garante que todos os caminhos estejam corretos.
- **Não confunda aprovação automática com autorização final.** Um Pull Request pode passar nos testes e ainda aguardar revisão humana.

O Belchior Lab segue crescendo do jeito que faz sentido por aqui: um pouco de código, um pouco de curiosidade e um diário das decisões — inclusive daquelas em que o melhor comando foi não executar comando nenhum.

> **Estado em 29/11/2026:** portal disponível pelo endereço GitHub Pages; pedido de domínio personalizado em análise. Este texto é um registro do processo, não uma confirmação de aprovação do domínio.
