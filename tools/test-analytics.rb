# Verifica o include real sem enviar métricas ou acessar a rede.
require 'jekyll'
require 'json'
require 'cgi'
source = File.read(File.expand_path('../_includes/web-analytics.html', __dir__))
cases = [
  ['producao_ativa', 'production', true, '0123456789abcdef0123456789abcdef', '/', true],
  ['previa_local', 'development', true, '0123456789abcdef0123456789abcdef', '/', false],
  ['desativado', 'production', false, '0123456789abcdef0123456789abcdef', '/', false],
  ['token_ausente', 'production', true, '   ', '/', false],
  ['previa_editorial', 'production', true, '0123456789abcdef0123456789abcdef', '/previews/musica-v4/', false]
]
results = cases.map do |name, environment, enabled, token, url, expected|
  html = Liquid::Template.parse(source).render!(
    'site' => {'data' => {'analytics' => {'enabled' => enabled, 'cloudflare_token' => token}}},
    'jekyll' => {'environment' => environment}, 'page' => {'url' => url}
  )
  count = html.scan('<script ').length
  raise "#{name}: quantidade incorreta de beacons" unless count == (expected ? 1 : 0)
  if expected
    data = html[/data-cf-beacon='([^']+)'/, 1]
    raise 'Token alterado' unless JSON.parse(CGI.unescapeHTML(data))['token'] == token
    raise 'Destino inesperado' unless html.include?('src="https://static.cloudflareinsights.com/beacon.min.js"')
    raise 'Tipo divergente do snippet oficial' unless html.include?('type="module"')
    raise 'Carregamento bloqueante' unless html.include?('<script defer ')
  end
  {'case' => name, 'status' => 'pass'}
end
File.write('/qa/analytics-tests.json', JSON.pretty_generate({'networkSubmissions' => 0, 'cases' => results}))
puts JSON.pretty_generate(results)
