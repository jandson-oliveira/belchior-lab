# Recados do Belchior Lab

## Onde chegam

O formulário público envia mensagens reais ao Formspree:

- Endpoint público: https://formspree.io/f/myewqbjp
- Caixa do responsável: https://formspree.io/forms/myewqbjp/submissions

O endpoint é público e não concede acesso à caixa de entrada. O login é necessário para ler as mensagens. Nenhuma chave administrativa ou senha é colocada no site.

O plano Free oferece 50 envios por mês e arquivo de envios por 30 dias, conforme a documentação consultada em 30/11/2026. Preserve as notificações recebidas na sua caixa de e-mail se precisar manter os registros por mais tempo. Não ative upgrades ou faturamento automático para aumentar o limite.

## Recados privados

O campo `visibility` chega como `private` quando o visitante escolhe “Só para o Jandson”. É a opção inicial do formulário. Não copie essas mensagens, nomes ou e-mails para o Pages CMS, arquivos do projeto, issues ou comentários públicos no GitHub.

Responder é uma ação manual do responsável. A newsletter é independente: não cadastre o visitante na lista porque ele deixou um recado ou um endereço de resposta.

## Publicar um recado autorizado

1. Abra a mensagem no Formspree. Confirme que `visibility` tem o valor `public`.
2. Revise o texto e o nome/apelido. Não publique dados pessoais de terceiros ou e-mails. Se for preciso alterar substancialmente o texto, combine com o autor antes.
3. Somente depois de revisar e aprovar, abra o Pages CMS do Belchior Lab e selecione **Mural — recados já aprovados**.
4. Adicione apenas nome/apelido (opcional), texto e data. Sem nome, o site usa “Visitante”.
5. Marque as duas confirmações: autorização do visitante e aprovação do responsável. Salve. O CMS cria um commit e o GitHub Pages recompila o mural.
6. Confira a Home e `/recados/#mural`. Na Home aparecem os seis recados mais recentes; a página do mural reúne todos os aprovados.

`_data/recados_publicos.yml` está em um repositório público. **Não use esse arquivo como fila de avaliação.** Somente mensagens autorizadas e já aprovadas devem entrar nele. Deixar uma confirmação desmarcada esconde o cartão na página, mas não torna o arquivo privado no GitHub. A verificação local `tools/validate-guestbook.rb` rejeita dados sem aprovação e campos extras, inclusive `email`. O Pages CMS não executa essa ferramenta ao salvar; a conferência humana antes de copiar e publicar continua obrigatória.

Os comentários são renderizados como texto escapado. Links e HTML enviados por visitantes não são executados. A resposta de sucesso do formulário nunca adiciona um cartão ao mural.

## Remoção

Se o autor pedir retirada, remova o registro pelo CMS e confira a recompilação. Como qualquer conteúdo de um repositório público, um registro publicado pode continuar no histórico do Git e em cópias de terceiros. Por isso, revise o conteúdo e a autorização antes de publicá-lo.

## Indisponibilidade

Falhas de rede, respostas sem confirmação e limite de envios mostram erro e preservam o texto do visitante. O código não repete envios automaticamente. Mensagens de sucesso dependem da confirmação real `ok: true` do Formspree.

Formshield, habilitação do formulário e arquivo de mensagens são gerenciados no serviço. Não desative filtros globais de segurança para testar formulários. O honeypot `_gotcha` complementa a filtragem de spam, sem substituir a proteção do serviço.

## Verificação antes de publicar

- `ruby tools/validate-guestbook.rb`: verifica configuração e campos do arquivo público.
- `ruby tools/test-guestbook.rb`: valida renderização, consentimento e escape em memória.
- `node --test tools/guestbook-contract.test.cjs`: valida envio, privacidade, erros e bloqueio de duplicações sem rede.
- Jekyll de produção e auditoria HTTP/HTML do site completo.
- Teste real de envio e conferência da caixa do Formspree; mensagens técnicas ficam fora do mural público.

## Referências oficiais

- https://formspree.io/plans/
- https://help.formspree.io/articles/account-management/account-limits/
- https://help.formspree.io/pt-br/articles/building-your-form/submit-forms-with-javascript-ajax/
- https://pagescms.org/docs/configuration/content/
