# Correspondências do Lab — ativação

## O que está preparado

O formulário da Home envia `email` e `embed=1` por POST nativo ao endpoint público do Buttondown. Não usa API privada, JavaScript para cadastrar, armazenamento local ou mensagens locais de sucesso. O fluxo do serviço pode pedir confirmação de e-mail, corrigir dados ou apresentar CAPTCHA. Referência: [integração HTML](https://docs.buttondown.com/building-your-subscriber-base).

O responsável criou uma conta e o painel autenticado exibiu o identificador público `jandson` e o link `https://buttondown.com/jandson`. O identificador foi registrado na configuração local, com captação ainda desativada. A confirmação da conta e a personalização persistida ainda precisam ser conferidas. Nenhuma inscrição, carta ou automação foi enviada por esta implementação.

## Conta e configuração

1. Acesse [o cadastro](https://buttondown.com/register), escolha o identificador e confirme o e-mail da conta. Use a senha somente no serviço; não a envie ao chat nem a coloque no repositório.
2. Em General, use **Correspondências do Lab** como nome, **Belchior Lab** como autor e o fuso **America/Sao_Paulo**. Descrição sugerida: “Experimentos, histórias e música brasileira. Tecnologia com história, música com memória.” Referência: [configuração e identidade](https://docs.buttondown.com/configuration-and-branding).
3. Para começar sem alterar o DNS, utilize o remetente padrão oferecido pelo serviço. Não habilite domínio personalizado nem complementos pagos nesta etapa. Confira o endereço de resposta no painel antes do teste. Referência: [endereços de envio](https://buttondown.com/blog/sending-email-address).
4. Informe ao Codex a URL pública que a conta mostrar, como `https://buttondown.com/SEU-IDENTIFICADOR`. Não presuma que `belchiorlab` esteja disponível ou reservado.
5. Após verificar a conta, preencher `buttondown_username` e ativar `enabled` em `_data/newsletter.yml`; manter `provider: buttondown`. Não inserir chaves de API. A Home ficará ativa somente na prévia local, até uma publicação do site ser autorizada.

## Limites e envio

O serviço anuncia gratuidade para os primeiros 100 assinantes. RSS-to-email e automações são complementos pagos; o preparo atual usa envios manuais. Preços e recursos devem ser conferidos antes de qualquer contratação: [preços oficiais](https://buttondown.com/pricing).

O formulário HTML básico é diferente do recurso avançado chamado Forms, que possui plano próprio. Esta integração utiliza o endpoint público documentado, não o construtor avançado: [HTML básico](https://docs.buttondown.com/building-your-subscriber-base), [Forms](https://docs.buttondown.com/forms).

## Teste real antes de marcar como ativo

O responsável deve indicar explicitamente um endereço que autoriza usar no teste. Não cadastrar contatos de terceiros, importar listas nem enviar campanha a toda a lista para validar a integração.

1. Conferir que a URL pública pertence à conta criada e carrega a identidade correta.
2. Na prévia local, deixar o e-mail vazio ou inválido e verificar a validação nativa do navegador.
3. Usar o e-mail de teste autorizado, marcar a concordância e enviar. Prosseguir no Buttondown se houver verificação adicional.
4. Confirmar o recebimento da mensagem de confirmação e clicar no link. Conferir que a inscrição ficou confirmada no serviço. Referência: [confirmação dupla](https://docs.buttondown.com/double-opt-in).
5. Copiar o conteúdo revisado de `PRIMEIRA-CARTA.md` para um rascunho no editor padrão. Fazer primeiro uma prévia e um envio de teste apenas ao endereço autorizado. Não agendar ou enviar à lista sem revisão do responsável.
6. No teste, conferir links e cancelamento. O Buttondown inclui o link individual de cancelamento: [envios e cancelamento](https://docs.buttondown.com/sending-emails).
7. Registrar resultado e evidências sem publicar endereços de assinantes no Git. Depois, manter os procedimentos normais de homologação e autorização de publicação do site.

## Evidências locais

`tools/test-newsletter.rb` renderiza o include real com Jekyll/Liquid em cenários de conta ausente, recurso desativado, formulário ativo, URL inválida e identificador codificado. Esses cenários não enviam solicitações de inscrição à internet. Eles não substituem confirmação e entrega reais na conta do responsável.
