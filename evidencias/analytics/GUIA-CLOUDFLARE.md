# Cloudflare Web Analytics — preparação

Domínio: https://belchior.is-a.dev/
Hospedagem preservada: GitHub Pages. DNS e HTTPS não precisam de alteração.

## Estado atual

O responsável entrou na conta e autorizou continuar. Foi cadastrado apenas o hostname belchior.is-a.dev em Web Analytics. O painel confirmou gratuidade e instalação por JS Snippet para hostname externo ao Cloudflare. Nenhuma cobrança, plano pago, zona DNS ou alteração de nameservers foi criada pelo agente.

A integração local está preparada em `_includes/web-analytics.html`, `_data/analytics.yml` e nos templates das 16 páginas. O token público real fornecido pelo painel está configurado para ativação em produção. As prévias locais e os caminhos /previews/ não carregam o beacon. A versão publicada com newsletter e melhorias visuais permanece funcionando.

## Procedimento e validação

1. Abrir Web Analytics no painel Cloudflare.
2. Adicionar somente o hostname `belchior.is-a.dev`.
3. Selecionar a instalação manual por trecho JavaScript, para site que não usa o proxy Cloudflare.
4. Obter o token público de `data-cf-beacon` em Manage site. Não gerar nem compartilhar token de API de administração.
5. Inserir o token público real na configuração local e ativar a integração.
6. Compilar e confirmar um único beacon em cada página de produção; manter ausência nas prévias.
7. Publicar somente a integração, preservando o domínio e as alterações aprovadas.
8. Verificar carregamento do script e o recebimento de visitas no painel; os dados podem levar alguns minutos para aparecer.

O histórico de acessos anterior à instalação não é recuperado. Bloqueadores de conteúdo podem impedir a coleta no navegador que os utiliza.

## Referências oficiais

- https://developers.cloudflare.com/web-analytics/about/
- https://developers.cloudflare.com/web-analytics/get-started/

## LinkedIn

Pedido adicional resolvido: campo do site reinserido como `https://belchior.is-a.dev`, salvo com confirmação “O item foi salvo” e conferido em Dados de contato como Blog. Nenhuma outra informação do perfil foi alterada pelo agente.
