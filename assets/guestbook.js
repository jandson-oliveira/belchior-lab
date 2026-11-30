/* Livro de visitas: envio real, privado por padrão; publicação depende do CMS. */
(() => {
  'use strict';
  const root = document.querySelector('[data-guestbook]');
  if (!root) return;
  const form = root.querySelector('[data-guestbook-form]');
  if (!form) return;
  const fields = form.querySelector('.guestbook-fields');
  const name = form.elements.namedItem('name');
  const message = form.elements.namedItem('message');
  const reply = form.elements.namedItem('reply_requested');
  const email = form.elements.namedItem('email');
  const button = form.querySelector('[data-guestbook-submit]');
  const result = form.querySelector('[data-guestbook-result]');
  const emailArea = form.querySelector('[data-guestbook-email-area]');
  const preview = root.querySelector('[data-guestbook-preview]');
  const privacy = root.querySelector('[data-guestbook-privacy]');
  const counter = root.querySelector('#guestbook-counter');
  let pending = false;
  const endpoint = form.getAttribute('action') || '';
  const configured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint) && !fields.disabled;
  const visibility = () => form.elements.namedItem('visibility').value;
  function render() {
    const publicMessage = visibility() === 'public';
    root.querySelector('[data-guestbook-preview-message]').textContent = message.value.trim() || 'Seu recado ganha forma aqui enquanto você escreve.';
    root.querySelector('[data-guestbook-preview-name]').textContent = '— ' + (name.value.trim() || 'Visitante');
    root.querySelector('[data-guestbook-preview-status]').textContent = publicMessage ? 'Para o mural · após revisão' : 'Particular · só para o Jandson';
    privacy.textContent = publicMessage
      ? 'Você autoriza publicar seu recado e seu nome depois da revisão do Jandson. Seu e-mail continua privado.'
      : 'Fica entre vocês. Seu recado não será publicado no site.';
    counter.textContent = message.value.length + ' / 500';
    emailArea.hidden = !reply.checked;
    email.disabled = !reply.checked;
    email.required = reply.checked;
  }
  function announce(text, error = false) {
    result.textContent = text;
    result.hidden = false;
    result.setAttribute('role', error ? 'alert' : 'status');
    result.classList.toggle('is-error', error);
  }
  preview.hidden = false;
  render();
  if (!configured) {
    fields.disabled = true;
    return;
  }
  form.addEventListener('input', event => {
    if (event.target === message) message.setCustomValidity('');
    if (!pending) result.hidden = true;
    render();
  });
  reply.addEventListener('change', () => {
    if (!reply.checked) email.value = '';
    render();
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending) return;
    if (!message.value.trim()) {
      message.setCustomValidity('Escreva seu recado antes de enviar.');
      message.reportValidity();
      return;
    }
    render();
    if (!form.reportValidity()) return;
    const choice = visibility();
    if (choice !== 'private' && choice !== 'public') return;
    const payload = new FormData(form);
    payload.set('name', name.value.trim());
    payload.set('message', message.value.trim());
    payload.set('visibility', choice);
    if (!reply.checked) {
      payload.delete('email');
      payload.delete('reply_requested');
    } else {
      payload.set('email', email.value.trim());
    }
    if (String(payload.get('_gotcha') || '').trim()) {
      announce('Não foi possível enviar. Recarregue a página e tente novamente.', true);
      return;
    }
    pending = true;
    fields.disabled = true;
    button.textContent = 'Enviando seu recado…';
    announce('Enviando com segurança. Aguarde um instante.');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', body: payload, headers: { Accept: 'application/json' },
        signal: controller.signal, credentials: 'omit', referrerPolicy: 'strict-origin-when-cross-origin'
      });
      let data;
      try { data = await response.json(); } catch { data = null; }
      if (response.status === 429) {
        announce('A caixa de recados está temporariamente indisponível. Aguarde e tente novamente mais tarde.', true);
        return;
      }
      if (!response.ok || data?.ok !== true) {
        announce('O serviço não confirmou o recebimento. Seu texto foi preservado; tente mais tarde ou fale com o Lab por e-mail.', true);
        return;
      }
      form.reset();
      render();
      announce(choice === 'public'
        ? 'Recado recebido! Ele ficará aguardando a revisão do Jandson antes de aparecer no mural.'
        : 'Recado recebido! Ele foi enviado em particular ao Jandson e não aparecerá no mural.');
    } catch {
      announce('Não conseguimos confirmar o envio. Seu texto foi preservado; confira sua conexão antes de tentar novamente.', true);
    } finally {
      window.clearTimeout(timeout);
      pending = false;
      fields.disabled = false;
      button.textContent = 'Deixar meu recado';
    }
  });
})();
