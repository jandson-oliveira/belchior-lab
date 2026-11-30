# Impede guardar e-mails ou uma fila privada no arquivo público do mural.
require 'yaml'
require 'date'
require 'uri'

guestbook_root = File.expand_path('..', __dir__)
guestbook_settings = YAML.safe_load(File.read(File.join(guestbook_root, '_data/guestbook.yml')))
raise 'enabled precisa ser booleano' unless [true, false].include?(guestbook_settings['enabled'])
if guestbook_settings['enabled']
  raise 'ID de formulário inválido' unless guestbook_settings['formspree_id'].to_s.match?(/\A[a-zA-Z0-9]+\z/)
end
guestbook_notes = YAML.safe_load(File.read(File.join(guestbook_root, '_data/recados_publicos.yml')), permitted_classes: [Date, Time])
raise 'O mural deve ser uma lista' unless guestbook_notes.is_a?(Array)
guestbook_notes.each_with_index do |note, index|
  raise "Recado #{index}: formato inválido" unless note.is_a?(Hash)
  allowed = %w[name message date publication_authorized approved]
  raise "Recado #{index}: campo privado ou desconhecido no mural público" unless (note.keys - allowed).empty?
  raise "Recado #{index}: somente recados autorizados e já aprovados podem entrar no repositório" unless note['publication_authorized'] == true && note['approved'] == true
  raise "Recado #{index}: texto inválido" unless note['message'].is_a?(String) && note['message'].strip.length.between?(1, 500)
  raise "Recado #{index}: nome inválido" unless note['name'].nil? || (note['name'].is_a?(String) && note['name'].length <= 50)
  Date.iso8601(note.fetch('date').to_s[0, 10])
end
puts "Mural público validado: #{guestbook_notes.length} recado(s); sem fila privada ou campo de e-mail."
