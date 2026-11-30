# Origem das artes da prévia V4

As artes raster desta pasta foram criadas com a ferramenta integrada imagegen em 30/11/2026 para a implementação local solicitada pelo responsável pelo Belchior Lab. Não são cópias de capas oficiais, fotografias históricas ou imagens recortadas do mockup. Não atribuímos licenças de terceiros fictícias nem prometemos exclusividade de conteúdo gerado por IA.

- `belchior-portrait.webp`: retrato artístico gerado, fundo transparente.
- `cartola-illustration.webp`: retrato artístico gerado; não é fotografia documental.
- `turntable-scene.webp`: cena original de vitrola, planta, caneca e LPs. A rotação usa uma camada circular de CSS com a própria arte; gabinete, braço e caneca são estáticos.
- `turntable-scene-lps-v2.webp`: edição da cena original pela ferramenta imagegen em 30/11/2026, ampliando as capas de LP apoiadas à esquerda da vitrola, conforme a correção do usuário. A cena original permanece preservada; a V2 é aplicada como camada visual pelo CSS e também fornece a textura do vinil animado.
- `record-sleeves.webp`: quatro artes editoriais originais em uma folha 2×2; não são as capas dos álbuns. A página informa essa distinção e o Spotify mostra as capas oficiais.
- `memories-triptych.webp`: paisagens e natureza-morta originais; a terceira cena é usada na pasta Memória afetiva.
- `memory-city.webp`, `memory-records.webp`, `memory-bench.webp`: imagens panorâmicas próprias, produzidas após inspeção para que skyline, caneca, banco e bicicleta apareçam inteiros nos cards.
- `paper.svg`, `brush.svg`: texturas desenhadas em código para a V4.

O arquivo aprovado `assets/belchior-logo.svg` é usado sem alterações, conforme solicitado. Música, metadados e capas oficiais permanecem no serviço Spotify, sujeitos ao acesso e às condições de cada visitante. Nenhum áudio foi baixado ou armazenado. As letras de músicas não foram reproduzidas. A frase decorativa foi fornecida no mockup; mantida sem autoria inventada. A reutilização pública de retratos e demais elementos deve passar pela homologação editorial do responsável; este registro documenta a origem técnica e não constitui parecer jurídico.

Os PNGs originais permanecem em `.codex/generated_images` do ambiente; cópias WebP otimizadas estão nesta pasta. Não há referências locais da missão versionadas. O mockup não é fundo da página.

## Prompts usados

Modo: ferramenta imagegen integrada (sem CLI ou chave de API). As imagens foram redimensionadas e codificadas como WebP com Sharp; não houve recorte do mockup.

### Correção das capas de LP ao lado da vitrola

Editar a cena original mantendo enquadramento, caneca, planta, vitrola, braço e posição do vinil. Ampliar apenas a pilha de capas de LP à esquerda em cerca de 25–30%, com proporção próxima a capas de discos de 12 polegadas, frente com arte original de sol terracota e cidade petróleo, papéis envelhecidos e várias capas sobrepostas. Elevar o topo das capas para perto da borda superior da vitrola e conservar todas as extremidades da cena, sem zoom global, títulos de álbuns ou logos novos. Ferramenta integrada imagegen; referência: `turntable-scene.webp`.

### scene

Use case: product-mockup. Create ONE original raster web asset, landscape 1536x864. A richly realistic vintage walnut record player on a warm wood tabletop, nostalgic Brazilian 1970s editorial mood, amber afternoon light. Composition absolutely critical: hanging pothos plant at far left; several upright worn LP sleeves with ORIGINAL abstract cream/terracotta/teal sun and city artwork at left behind a speckled enamel coffee mug in foreground; large wooden turntable occupies right 67% of frame, front wood fascia with no text. Camera near top down, slight visible wood front. On black deck a large BLACK CIRCULAR vinyl with fine grooves and orange cream label with original little tree sun artwork; center located precisely at x=63% of full image, y=46%, diameter 47% of image height. Vinyl perfectly circular facing camera, no perspective ellipse. Chrome tonearm parked along far right edge of deck, not crossing record. No words, no logos, no text, no UI. Background aged cream plaster. Sharp wood grain, scratched LP paper, glossy vinyl reflections, chrome details, plausible shadows. Fill frame without blank margins. This is one still-life scene asset, NOT a screenshot of a website. Final image will have a spinning disc layer drawn over it.

### portrait

Use case: illustration-story. Single isolated waist-up portrait of Brazilian singer Belchior as a young adult in the 1970s, recognizable flowing curly hair and broad mustache, gazing upward toward upper left, open cream shirt. Original high contrast editorial woodcut / vintage screenprint. Deep petroleum teal ink #082f36 and warm cream highlights, subtle distressed paper ink texture. Framing head fully within canvas with generous hair breathing room, shoulders included. Actual transparent background, no rectangle, no sun, no scenery, no words or letters. This is a layered website hero portrait asset, visually evocative and artistic, not a photograph or album cover.

### memories

Use case: illustration-story. ONE panoramic editorial illustration composed of THREE equal adjacent square scenes in a horizontal triptych, no frames no borders no gaps. Richly textured nostalgic Brazilian 1970s printed-paper and realistic photographic collage aesthetic, warm terracotta gold sunset and very deep teal, weathered grain. LEFT THIRD: dark spreading tree framing warm sunset over Brazilian city skyline, no people. CENTER THIRD: close view of speckled enamel coffee mug in front of crate of worn original abstract-art vinyl sleeves and a glossy record on wood, strong warm light. RIGHT THIRD: park bench and bicycle silhouetted beside calm waterfront and city at golden sunset, trees framing. Each third a complete distinct centered scene, image will be used as panoramic original artwork with CSS background-position to show each scene. Absolutely no lettering or logos or watermark. Landscape 3:1.

### samba

Use case: illustration-story. Original nostalgic editorial portrait of Brazilian composer Cartola, older Black man wearing a simple fedora, dark sunglasses, dark suit and light shirt, holding acoustic guitar, beside original pink and green flowers against a warm textured ochre and deep teal background. Waist up, subject centered-left, portrait orientation. Vintage 1970s Brazilian cultural magazine, beautifully detailed painterly woodcut with authentic paper ink texture and warm light. Not a recreation of any existing photo or record cover. No text, no letters, no logos. This is an original illustrated folder artwork for a music stories library.

### sleeves

Use case: illustration-story. ONE asset sheet with FOUR distinct equal SQUARE original record-sleeve artworks, precisely laid out 2x2 with no borders, gutters, gaps or text. Detailed aged screenprint paper texture, editorial Brazilian 1970s record-sleeve art, deep petroleum teal, burnt orange, golden cream. Top left: orange sunset and dark lone spreading tree on terracotta hills. Top right: dense teal and gold Rio hillside buildings and full cream moon. Bottom left: lush pink flowers and dark green leaves on warm rose and cream. Bottom right: winding cream road into teal city skyline and giant orange sun. Each quadrant centered, intricate and beautiful, whole artwork fills its quadrant. Absolutely no words or logos, these are original editorial illustrations and NOT reproductions of real album covers.

### memory-city

Use case: illustration-story. ONE very wide panoramic 3:1 landscape web card image. Original richly textured warm Brazilian vintage screenprint and photorealistic collage aesthetic, deep teal, sunset terracotta and amber gold, aged paper grain. A spreading dark tree on left frames the golden setting sun and full Brazilian city skyline along the lower horizon, visible from top to bottom within the short panoramic crop. All key details must fit the central horizontal band: tree canopy upper edge, buildings and glowing sunset clearly visible. No text, words, border, frames or logos. Designed for display at 420 by 145 pixels, panoramic horizontal composition rather than square.

### memory-records

Use case: photorealistic-natural. ONE very wide panoramic 3:1 landscape web card image. Close view of a speckled cream enamel coffee mug at left and glossy record at right in front of wood crate of worn original abstract cream/terracotta/teal vinyl sleeves. Mug and entire upper rim fully visible, vinyl record visible in the short panoramic composition; camera eye level to tabletop. Warm amber afternoon light, authentic wood grain and paper textures, nostalgic 1970s editorial still-life, slightly aged printed-paper grain. No words, no logos, no brand, no border. Designed for display at 420x145 pixels, not square.

### memory-bench

Use case: illustration-story. ONE very wide panoramic 3:1 landscape web card image. Original richly textured warm Brazilian 1970s printed-paper collage illustration. Dark park bench fully visible in lower left-middle and a complete bicycle at lower right on waterfront promenade; warm golden setting sun at center, calm water and distant city skyline behind. Dark trees and canopy frame upper edges. Petroleum teal silhouettes, burnt orange gold light. Both bench AND bicycle must fit comfortably inside short panoramic frame, all objects visible from top to bottom. No people, text, lettering, logos or border. Designed to display at 420 by 145 pixels, very wide rather than square.
