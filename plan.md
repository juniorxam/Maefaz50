# Convite 50 anos — plano de implementação e design

## Produto

Site público, responsivo e acolhedor para Claudineia, conhecida por todos como Cláudia, professora, convidar amigos e familiares para os seus 50 anos no dia 25 de dezembro de 2026, a partir das 12h00, na sua casa — 407 Norte, Alameda 9, Lote 3, QC 01. A experiência deve funcionar como convite digital em português brasileiro, escrito em primeira pessoa, criar emoção através de memórias fotográficas, informar os convidados e recolher confirmações de presença sem exigir conta.

## Implementação

- Frontend React + Vite no starter `web-db-user`, com uma única página em `/` e manifesto de rotas em `public/manus-routes.json`.
- Backend Express/tRPC com uma procedure pública `rsvp.submit` para validar e guardar inscrições.
- Drizzle/MySQL com tabela `rsvps`, mantendo a tabela `users` original do starter para compatibilidade.
- Os dados do formulário são: nome, contacto, número de acompanhantes e observações. A resposta devolve uma mensagem de confirmação para o convidado.
- A galeria usa agora 12 fotografias reais recebidas em arquivo compactado; a captura de ecrã e uma fotografia que não correspondia à aniversariante foram excluídas, e as imagens foram otimizadas para carregamento web sem alterar os originais.
- O projeto será executado em `PORT=3000`, validado com `pnpm check`, `pnpm build` e pedidos HTTP ao preview. Depois será guardado no Git canónico e ligado ao GitHub/Vercel quando as integrações estiverem disponíveis.

## Direção visual escolhida

### Estilo e probabilidade

- Editorial romântico de galeria de família — 0,68
- Festa tropical contemporânea — 0,07
- Minimalismo branco de convite de casamento — 0,05

### Design Movement

Convite editorial de luxo discreto, inspirado em papelaria de celebrações íntimas, álbuns analógicos e capas de revista cultural.

### Core Principles

1. Calor humano antes de ornamentação: a página deve parecer uma carta de família, não um template de evento.
2. Ritmo assimétrico: blocos alternados, números grandes e uma galeria com diferentes proporções evitam uma grelha centralizada genérica.
3. Contraste tátil: vinho profundo, creme de papel e dourado suave sugerem uma celebração especial sem parecer infantil.
4. Clareza gentil: cada informação prática e cada campo do RSVP aparece com linguagem simples e espaço generoso.

### Color Philosophy

O amarelo solar é a assinatura da aniversariante: comunica alegria, calor e a energia de uma vida bem vivida. O creme quente remete para papel e fotografias impressas; o castanho profundo dá contraste editorial; o dourado queimado aparece em linhas e pequenos detalhes para manter a sensação de celebração especial.

### Layout Paradigm

Uma narrativa vertical de revista: hero com composição dividida, faixa de data em sobreposição, secção de homenagem em duas colunas, galeria assimétrica e RSVP num painel de papel destacado. A navegação é curta e fixa, mas não domina a leitura.

### Signature Elements

- Selo circular `50` com linha fina e aparência de carimbo de convite.
- Linhas horizontais douradas e pequenos marcadores em forma de estrela de quatro pontas.
- Molduras de fotografia com bordas irregulares e legendas manuscritas discretas.

### Interaction Philosophy

Interações pequenas e convidativas: âncoras suaves, cartões que sobem alguns pixels no hover, foco visível nos campos e feedback do RSVP dentro do próprio painel. Nada deve competir com a história da aniversariante.

### Animation

Entrada inicial com fade-up curto e escalonado; a data aparece um pouco depois do título; cartões da galeria elevam-se suavemente; o formulário troca para o estado de sucesso sem deslocação brusca. Respeitar `prefers-reduced-motion` e manter todas as transições entre 180–500 ms.

### Typography System

`Cormorant Garamond` para títulos, números e citações; `DM Sans` para navegação, informações e formulário. H1 grande e respirado, labels em caixa alta pequena com tracking largo, corpo com largura limitada e line-height generoso.

### Brand Essence

Um abraço digital para reunir quem ama a aniversariante em torno dos seus 50 anos. Personalidade: íntima, elegante, luminosa.

### Brand Voice

Afetuosa, direta e com pequenas imagens poéticas, sem frases genéricas de evento. Exemplos: “Uma vida inteira de histórias merece uma noite para as celebrar.” e “Guarda o dia — queremos brindar contigo.”

### Wordmark & Logo

Marca tipográfica com “M.” em serif itálica dentro de um círculo incompleto, acompanhada da assinatura “cinquenta voltas ao sol”. No site, o círculo é desenhado em CSS para continuar nítido em qualquer tamanho.

### Signature Brand Color

Amarelo sol `#F4C542`, usado como assinatura visual em botões, títulos de destaque, selos e pequenos detalhes editoriais.
