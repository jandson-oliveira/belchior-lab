# Renderiza o mural real com mensagens fictícias em memória. Não envia recados.
require 'jekyll'
require 'json'
require_relative 'validate-guestbook'

Liquid::Template.register_filter(Jekyll::Filters)
guestbook_template = File.read(File.expand_path('../_includes/guestbook-wall.html', __dir__))
def render_wall(template, notes, limit = 6)
  Liquid::Template.parse(template).render!(
    'site' => {'data' => {'recados_publicos' => notes}}, 'include' => {'limit' => limit}
  )
end
base = {'name' => 'Visitante de teste', 'message' => 'Recado aprovado de teste', 'date' => '2026-11-30', 'approved' => true, 'publication_authorized' => true}
results = []
[
  ['aprovado_autorizado', [base], true],
  ['sem_aprovacao', [base.merge('approved' => false)], false],
  ['sem_autorizacao', [base.merge('publication_authorized' => false)], false],
  ['sem_campos_de_consentimento', [base.reject { |key, _| %w[approved publication_authorized].include?(key) }], false],
  ['consentimento_textual_rejeitado', [base.merge('publication_authorized' => 'true')], false],
  ['texto_vazio', [base.merge('message' => '')], false],
  ['mural_vazio', [], false]
].each do |name, notes, expected|
  html = render_wall(guestbook_template, notes)
  raise "#{name}: exposição incorreta" unless html.include?('<article') == expected
  results << {'case' => name, 'status' => 'pass'}
end
html = render_wall(guestbook_template, [base.merge('name' => '<img src=x onerror=alert(1)>', 'message' => '<script>alert(1)</script>', 'email' => 'privado@exemplo.invalid')])
raise 'HTML não escapado' if html.include?('<script>') || html.include?('<img')
raise 'Texto removido em vez de escapado' unless html.include?('&lt;script&gt;')
raise 'E-mail exposto pelo renderizador' if html.include?('privado@exemplo.invalid')
results << {'case' => 'texto_escapado_e_email_ignorado', 'status' => 'pass'}
html = render_wall(guestbook_template, [base.merge('name' => nil)])
raise 'Autor anônimo ausente' unless html.include?('Visitante')
results << {'case' => 'nome_opcional', 'status' => 'pass'}
html = render_wall(guestbook_template, [base.merge('message' => 'Antigo', 'date' => '2026-11-29'), base.merge('message' => 'Recente')], 1)
raise 'Limite ou ordenação incorretos' unless html.include?('Recente') && !html.include?('Antigo')
results << {'case' => 'ordem_recente_e_limite', 'status' => 'pass'}
File.write('/qa/guestbook-liquid-tests.json', JSON.pretty_generate({'networkSubmissions' => 0, 'cases' => results}))
puts JSON.pretty_generate(results)
