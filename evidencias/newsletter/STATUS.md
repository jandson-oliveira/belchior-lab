> Registro histórico dos testes anteriores à publicação. Em 30/11/2026, o responsável autorizou publicar as melhorias aprovadas e a newsletter em https://belchior.is-a.dev/. Esta versão inclui a integração ativa; as referências abaixo a trabalho somente local descrevem a etapa de homologação.

# Estado da integração — 30/11/2026

- Serviço proposto: Buttondown, sem complementos pagos. O preço público anuncia gratuidade para os primeiros 100 assinantes; reavaliar limites antes de ampliar a lista.
- Conta real observada no painel autenticado: identificador público `jandson`, URL `https://buttondown.com/jandson`.
- Nome “Correspondências do Lab” e descrição editorial salvos no painel, com confirmação “Changes saved”. Remetente “Belchior Lab” e cor #a5452c também salvos. Idioma Português (Brasil) e fuso America/Sao_Paulo salvos e conferidos.
- Após o usuário disponibilizar a janela, o painel foi configurado por CUA no Chrome. A seção Billing mostrou Plan Free, zero assinantes cobrados e nenhuma fatura. Nenhum upgrade foi contratado. A tarefa de confirmação de e-mail no onboarding estava marcada como concluída.
- Integração local: POST HTML nativo documentado pelo serviço; campo e concordância obrigatórios; nenhuma chave privada; sem JavaScript simulando sucesso.
- Configuração: identificador real registrado, `enabled: true` apenas no checkout e na prévia local para executar o teste autorizado. O site público não foi atualizado.
- Seis testes Liquid/Jekyll passaram, sem submissões na rede; resultados em `testes-liquid.json`.
- Build Jekyll passou (25,879 segundos de geração). Auditoria posterior: 16 páginas e 49 recursos locais sem erros. Oito testes de player/biblioteca também passaram.
- Página explicativa `/newsletter/` e rascunho `PRIMEIRA-CARTA.md` preparados.
- O usuário autorizou explicitamente um endereço próprio para o teste de confirmação/cancelamento. O resultado será registrado sem divulgar o endereço no repositório. Nenhuma campanha foi enviada. Nenhum cartão, plano pago, RSS pago ou automação paga foi contratado/ativado.

## Validação real da inscrição

- Plano **Free**, zero assinantes cobrados e nenhuma fatura foram observados no painel Billing.
- Nome, descrição, autor Belchior Lab, destaque terracota, português do Brasil e America/Sao_Paulo foram salvos; o serviço mostrou “Changes saved”.
- Onboarding mostrou a confirmação de e-mail da conta marcada como concluída.
- O painel Embedding confirmou o endpoint público `/api/emails/embed-subscribe/jandson` e o método POST.
- Prévia local ativada e recompilada. Build final desta etapa: 21,971 segundos de geração. Seis testes Liquid passaram.
- No Chrome real, o formulário bloqueou campo vazio com “Preencha este campo” e concordância não marcada com “Marque esta caixa se deseja continuar”.
- Após a interação do responsável durante o teste com seu endereço expressamente autorizado, a tela real do Buttondown exibiu que uma mensagem de confirmação foi enviada. O endereço não foi incluído nas evidências versionáveis.
- O responsável informou que a confirmação foi concluída (“boa, tudo certo”). Na revisão seguinte, a mensagem de boas-vindas do remetente Belchior Lab também estava visível na lista de mensagens do Gmail; o conteúdo dessa mensagem não foi aberto nesta revisão. Isso confirma o avanço além da solicitação inicial. Nenhuma campanha editorial foi enviada pelo agente.
- O cancelamento não foi executado no endereço do responsável. O resultado desse teste específico ainda não é declarado concluído; não se removeu sua inscrição durante a revisão geral.

O formulário está ativo apenas na prévia local. Nenhuma publicação do site foi realizada. Cadastro, confirmação informada pelo responsável e mensagem de boas-vindas observada estão registrados; cancelamento permanece uma checagem operacional separada.
