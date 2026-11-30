# Renderiza o include real com Liquid/Jekyll. Não acessa a rede nem envia e-mails.
require 'jekyll'
require 'json'
require 'uri'
require 'yaml'
require 'fileutils'

root = File.expand_path('..', __dir__)
template = File.read(File.join(root, '_includes/newsletter.html'))
Liquid::Template.register_filter(Jekyll::Filters)
site = Jekyll::Site.new(Jekyll.configuration({
  'source' => root, 'destination' => '/qa/newsletter-unused',
  'quiet' => true
}))
config = YAML.safe_load(File.read(File.join(root, '_data/newsletter.yml')))
raise 'enabled deve ser booleano' unless [true, false].include?(config['enabled'])
if config['enabled'] && config['provider'] == 'buttondown'
  raise 'Identificador Buttondown ausente ou inválido' unless config['buttondown_username'].to_s.match?(/\A[a-zA-Z0-9_-]+\z/)
end

defaults = {'enabled' => false, 'provider' => 'buttondown', 'buttondown_username' => '', 'signup_url' => ''}
cases = {
  'desativado_com_conta' => defaults.merge('buttondown_username' => 'fixture-lab'),
  'ativado_sem_conta' => defaults.merge('enabled' => true),
  'buttondown_ativo' => defaults.merge('enabled' => true, 'buttondown_username' => 'fixture-lab'),
  'alternativa_https' => defaults.merge('enabled' => true, 'provider' => 'hosted', 'signup_url' => 'https://example.invalid/signup'),
  'url_insegura_rejeitada' => defaults.merge('enabled' => true, 'provider' => 'hosted', 'signup_url' => 'javascript:alert(1)'),
  'identificador_codificado' => defaults.merge('enabled' => true, 'buttondown_username' => 'fixture/<script>')
}
FileUtils.mkdir_p('/qa/newsletter-fixtures')
results = []
cases.each do |name, data|
  html = Liquid::Template.parse(template).render!(
    {'site' => {'data' => {'newsletter' => data}}}, registers: {site: site}
  )
  File.write("/qa/newsletter-fixtures/#{name}.html", html)
  case name
  when 'buttondown_ativo'
    action = html[/<form[^>]+action="([^"]+)"/, 1]
    raise 'Destino incorreto' unless action == 'https://buttondown.com/api/emails/embed-subscribe/fixture-lab'
    raise 'Deve enviar POST nativo' unless html.match?(/<form[^>]+method="post"/)
    raise 'Campo email obrigatório ausente' unless html.match?(/<input[^>]+name="email"[^>]+required/)
    raise 'Consentimento obrigatório ausente' unless html.match?(/id="newsletter-consent"[^>]+required/)
    raise 'Consentimento pré-selecionado' if html.match?(/id="newsletter-consent"[^>]+checked/)
    raise 'Campo embed ausente' unless html.include?('type="hidden" name="embed" value="1"')
    raise 'Link explicativo incorreto' unless html.include?("href=\"#{site.config['baseurl']}/newsletter/\"")
    raise 'Não deve simular inscrição' if html.include?('disabled') || html.include?('Inscrições em breve')
  when 'alternativa_https'
    raise 'Link hospedado ausente' unless html.include?('href="https://example.invalid/signup"')
    raise 'Link hospedado não deve enviar e-mail local' if html.include?('<form')
  when 'identificador_codificado'
    action = html[/<form[^>]+action="([^"]+)"/, 1]
    raise 'Host alterado' unless URI.parse(action).host == 'buttondown.com'
    raise 'Identificador não codificado' if action.include?('<script>') || html.include?('/fixture/<script>')
  else
    raise 'Formulário sem ativação válida' if html.include?('<form')
    raise 'Estado indisponível ausente' unless html.include?('Inscrições em breve') && html.include?('disabled')
  end
  raise 'Script de captação inesperado' if html.match?(/<script|localStorage|sessionStorage|fetch\(/)
  results << {'case' => name, 'status' => 'pass'}
end
File.write('/qa/newsletter-tests.json', JSON.pretty_generate({'networkSubmissions' => 0, 'cases' => results}))
puts JSON.pretty_generate(results)
if ARGV.include?('--build-site')
  ok = system('/qa/gems/bin/jekyll', 'build', '--config', '_config.yml,tools/jekyll-local.yml',
              '--destination', '/qa/site/belchior-lab', '--trace', chdir: root)
  abort 'A compilação Jekyll falhou' unless ok
end
