/* Testa privacidade e confirmações reais de HTTP usando o código de produção. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/guestbook.js', 'utf8');
function setup(options = {}) {
  const node = () => ({ value: '', checked: false, disabled: false, required: false, hidden: true, textContent: '', listeners: {}, attrs: {},
    classList: { toggle() {} }, addEventListener(name, handler) { this.listeners[name] = handler; },
    setAttribute(name, value) { this.attrs[name] = value; }, setCustomValidity(value) { this.validation = value; }, reportValidity() { return !this.validation; } });
  const fields = node(), name = node(), message = node(), reply = node(), email = node(), choice = node();
  choice.value = 'private';
  const result = node(), button = node(), preview = node();
  const form = node();
  const controls = { name, message, reply_requested: reply, email, visibility: choice };
  form.elements = { namedItem: key => controls[key] };
  form.getAttribute = () => options.endpoint || 'https://formspree.io/f/fixturelab';
  form.querySelector = selector => selector === '.guestbook-fields' ? fields : selector === '[data-guestbook-submit]' ? button : selector === '[data-guestbook-result]' ? result : node();
  form.reportValidity = () => !(email.required && !email.value.includes('@'));
  form.reset = () => { name.value = ''; message.value = ''; email.value = ''; reply.checked = false; choice.value = 'private'; };
  const ids = { '[data-guestbook-form]': form, '[data-guestbook-preview]': preview };
  const root = { querySelector(selector) { return ids[selector] ||= node(); } };
  class Payload extends Map {
    constructor() {
      super();
      for (const [key, element] of Object.entries(controls)) {
        if (fields.disabled || element.disabled || (key === 'reply_requested' && !element.checked)) continue;
        this.set(key, key === 'reply_requested' ? 'yes' : element.value);
      }
      this.set('_gotcha', options.honeypot || '');
    }
  }
  const calls = [];
  const fetch = (url, request) => {
    calls.push({ url, request });
    if (options.fetch) return options.fetch(url, request);
    return Promise.resolve({ ok: true, status: 200, json: async () => ({ ok: true }) });
  };
  vm.runInNewContext(source, { document: { querySelector: () => root }, FormData: Payload, AbortController,
    fetch, window: { setTimeout: () => 1, clearTimeout() {} } });
  return { form, fields, name, message, reply, email, choice, result, calls, root,
    submit() { return form.listeners.submit?.({ preventDefault() {} }); },
    input(element) { form.listeners.input({ target: element }); } };
}
test('envio privado não publica bilhete nem envia e-mail sem solicitação', async () => {
  const s = setup(); s.message.value = 'Meu recado particular'; s.email.value = 'nao-enviar@exemplo.invalid';
  await s.submit();
  assert.equal(s.calls.length, 1);
  assert.equal(s.calls[0].request.body.get('visibility'), 'private');
  assert.equal(s.calls[0].request.body.has('email'), false);
  assert.match(s.result.textContent, /não aparecerá no mural/);
  assert.equal(s.message.value, '');
});
test('recado público aguarda revisão; resposta opcional envia e-mail apenas ao serviço', async () => {
  const s = setup(); s.choice.value = 'public'; s.message.value = 'Um recado público'; s.reply.checked = true; s.email.value = 'resposta@exemplo.invalid';
  await s.submit();
  assert.equal(s.calls[0].request.body.get('visibility'), 'public');
  assert.equal(s.calls[0].request.body.get('email'), 'resposta@exemplo.invalid');
  assert.match(s.result.textContent, /aguardando a revisão/);
  assert.equal(s.choice.value, 'private');
});
test('rejeição, limite, resposta ambígua e falha de rede preservam o texto', async () => {
  for (const response of [
    () => Promise.resolve({ ok: false, status: 422, json: async () => ({ ok: false }) }),
    () => Promise.resolve({ ok: false, status: 429, json: async () => ({ ok: false }) }),
    () => Promise.resolve({ ok: true, status: 200, json: async () => ({}) }),
    () => Promise.reject(new Error('offline'))
  ]) {
    const s = setup({ fetch: response }); s.message.value = 'Texto a preservar';
    await s.submit();
    assert.equal(s.message.value, 'Texto a preservar');
    assert.equal(s.result.attrs.role, 'alert');
    assert.equal(s.fields.disabled, false);
    assert.doesNotMatch(s.result.textContent, /Recado recebido!/);
  }
});
test('envio em andamento bloqueia duplicação e reabilita formulário ao terminar', async () => {
  let complete;
  const s = setup({ fetch: () => new Promise(resolve => { complete = resolve; }) });
  s.message.value = 'Uma única mensagem'; const first = s.submit();
  assert.equal(s.fields.disabled, true); await s.submit(); assert.equal(s.calls.length, 1);
  complete({ ok: true, status: 200, json: async () => ({ ok: true }) }); await first;
  assert.equal(s.fields.disabled, false);
});
test('espaços em branco, pedido de resposta sem e-mail e honeypot não enviam', async () => {
  const blank = setup(); blank.message.value = '   '; await blank.submit(); assert.equal(blank.calls.length, 0);
  const email = setup(); email.message.value = 'Olá'; email.reply.checked = true; await email.submit(); assert.equal(email.calls.length, 0);
  const bot = setup({ honeypot: 'filled' }); bot.message.value = 'Olá'; await bot.submit(); assert.equal(bot.calls.length, 0);
});
test('endpoint inesperado desativa envio e texto da prévia permanece literal', () => {
  const invalid = setup({ endpoint: 'https://exemplo.invalid/roubar' }); assert.equal(invalid.fields.disabled, true); assert.equal(invalid.form.listeners.submit, undefined);
  const s = setup(); s.message.value = '<img src=x onerror=alert(1)>'; s.input(s.message);
  assert.equal(s.root.querySelector('[data-guestbook-preview-message]').textContent, s.message.value);
});
