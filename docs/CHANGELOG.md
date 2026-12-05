# Changelog

- (2026-12-05) Adicionada à página inicial a seção "Do MDF ao presente" (`components/CaixaScroll3D.tsx`):
  uma caixa de MDF em 3D feita só com CSS que gira, abre a tampa (dobradiça por fora da caixa) e
  mostra o logo conforme o cliente rola a página, e no fim sai voando da tela. Tem textura de MDF
  cru, bordas queimadas do corte a laser, encaixes nos cantos, paredes com espessura e gravações.
  Três frases acompanham as etapas. Para quem prefere menos movimento, a caixa fica parada e aberta.

- (2026-12-05) Removida a faixa branca que aparecia ao rolar além do topo, do fim ou das laterais
  da página: o `html` agora usa o mesmo fundo marfim do site e o efeito elástico de rolagem nas
  bordas foi desativado (`overscroll-behavior: none`), com corte de transbordo horizontal.

- (2026-12-05) Novo visual mais sofisticado para o site, mantendo as cores da marca: títulos em
  Fraunces, fundo marfim, rótulos com fio dourado, faixa superior com as lojas, cabeçalho que
  encolhe ao rolar e rodapé reformulado. A página inicial ganhou hero editorial, diferenciais
  com ícones, atalhos por categoria, chamada para corte a laser e cartões das duas lojas. Os
  cards de produto agora usam foto vertical, troca para a segunda foto ao passar o mouse,
  preço em reais formatado e botões discretos de pedido por loja. O catálogo recebeu busca
  com ícone, filtro de categoria em botões e barra de filtros fixa no celular; a página do
  produto ganhou trilha de navegação, galeria com foto principal ampliada e bloco de pedido
  pelo WhatsApp.

- (2026-12-05) Sanity Studio reorganizado: tela inicial **Painel** com indicadores e atalhos,
  menu em seções (Catálogo, Galeria de fotos, Avaliações, Lojas, Categorias) com listas
  filtradas, ícones nos tipos, abas no formulário de produto, ordenações, tema com as cores da
  marca e Studio em tela cheia. Nomes de campos, tipos e documentos existentes foram mantidos.

- (2026-09-25) Facilitado o cadastro no Sanity Studio: Produtos e Galeria agora aparecem
  primeiro no menu; formulários de produto e foto da galeria explicam os campos obrigatórios
  e como adicionar imagens; prévias de produtos mostram nome, foto, código e categoria quando
  disponíveis. Nomes internos, tipos, consultas e documentos existentes foram preservados.

- (2026-08-27) Removidas as setas laterais de navegação do carrossel do Hero da Home,
  mantendo autoplay de 5 segundos, transição, pausa ao passar o mouse e indicadores
  inferiores clicáveis para seleção manual das imagens.

- (2026-08-27) Aprimorado o catálogo com barra de resultados com pluralização correta,
  ordenação por recência, nome e preço, filtros ativos removíveis individualmente e
  botão para limpar filtros. Os cards receberam hover sutil, CTA “Ver detalhes”, SKU
  secundário, imagens padronizadas e estado vazio amigável com CTAs de limpeza e WhatsApp,
  mantendo layout responsivo, favoritos e disponibilidade por unidade.

- (2026-08-27) Substituído o link simples do Instagram em `/contato` por um botão
  responsivo com ícone Lucide, foco acessível, hover institucional e abertura do perfil
  em nova aba. O link discreto do Instagram no Footer foi mantido clicável e recebeu o
  mesmo tratamento de segurança no `target`.

- (2026-08-26) Alterado o comportamento dos itens da Galeria: cada foto publicada agora
  navega semanticamente para `/catalogo` ao ser clicada, com foco acessível, cursor e CTA
  discreto no overlay. O overlay interativo anterior da Galeria foi removido para evitar
  conflito de clique; o lightbox das imagens dos produtos permanece inalterado.

- (2026-08-26) Removido o sistema de tema claro/escuro, incluindo alternância no Footer,
  persistência de preferência, detecção do tema do sistema, script anti-flash e estilos
  específicos. O projeto voltou a utilizar exclusivamente o tema claro institucional, sem
  alterar carrossel, avaliações, catálogo, favoritos, WhatsApp, PWA ou demais funcionalidades.

- (2026-08-26) Substituída a composição de imagens empilhadas do Hero por um carrossel
  automático com `MDF_boxes.jpeg` e `Caixas_de_MDF.jpeg`, incluindo autoplay de 5 segundos,
  indicadores, setas acessíveis, pausa ao passar o mouse e transição discreta.

- (2026-08-26) Substituído o placeholder do Hero da Home por uma composição responsiva
  com as imagens reais `MDF_boxes.jpeg` e `Caixas_de_MDF.jpeg`. O item `Avalie` foi
  reposicionado para depois de `Contato` nos menus desktop e mobile.

- (2026-08-26) Adicionado o sistema de avaliações integrado ao Sanity: schema `avaliacao`,
  formulário público em `/avaliar`, API server-side com honeypot e aprovação manual. O
  pop-up global exibe, no desktop, apenas avaliações aprovadas com 4 ou 5 estrelas,
  alternando avaliações com nome anonimizado, resumo do comentário e suporte a teclado,
  redução de movimento e fechamento manual. Notas de 1 a 3 permanecem armazenadas para
  análise interna e a variável privada `SANITY_API_WRITE_TOKEN` foi documentada.

- (2026-08-26) Alterado o título do catálogo para “Encontre sua peça ideal”. Adicionado o
  campo opcional e único **Código / SKU** ao schema de produtos, com definição manual no
  Sanity. O SKU é exibido no catálogo e na página do produto e incluído nas mensagens de
  WhatsApp de disponibilidade e de orçamento dos favoritos quando estiver disponível.

- (2026-08-25) Adicionado botão para compartilhar produtos por compartilhamento nativo
  ou cópia do link na página de detalhe.
- (2026-08-25) Restaurado o verde escuro `#16803F` nos botões e links de WhatsApp.
- (2026-08-25) Adicionado scroll reveal discreto aos cards, com respeito à preferência
  de redução de movimento, e manifest PWA básico usando a logo da marca.

- (2026-08-25) Adicionados lightbox acessível para a galeria de produtos e skeletons
  de carregamento para o catálogo e os destaques da página inicial.

- (2026-08-25) Adicionados favoritos persistentes no navegador, pedido de orçamento dos
  favoritos via WhatsApp e botão flutuante de contato para as duas unidades.

Todas as mudanças relevantes deste projeto são registradas aqui em ordem cronológica.

## [Não lançado]

### Alterações recentes

- (2026-08-25) Removida da FAQ a pergunta sobre reserva de produtos pelo WhatsApp e sua
  resposta, mantendo as 13 perguntas restantes e o funcionamento do acordeão, com a
  primeira pergunta aberta por padrão.
- (2026-08-19) Aumentado o tamanho dos links de disponibilidade por loja e aplicada a
  cor verde WhatsApp (`#25D366`) no fundo e no hover, facilitando o toque e mantendo a
  consistência visual com os demais botões de contato.
- (2026-08-19) Os selos de disponibilidade no catálogo e na página de produto agora
  funcionam como links independentes para cada unidade. Cada link usa o WhatsApp
  cadastrado no schema `loja` e abre uma mensagem pré-preenchida com o nome do produto.
- (2026-08-19) Corrigido o hydration mismatch em `/galeria`, `/unidades`, `/faq` e
  `/contato`: removidos os layouts de rota que duplicavam `<html>` e `<body>`, deixando
  o layout raiz como a única árvore HTML. A causa era HTML inválido reparado pelo
  navegador antes da hidratação, o que afetava principalmente o Header. Também foi
  verificado que essas páginas não usam APIs de navegador ou valores aleatórios durante
  a renderização e que FAQ, Galeria e StoreCard usam chaves e nesting válidos.
- Revisão de acessibilidade: foco visível, alts descritivos, contraste reforçado e imagens com `next/image`.
- Metadata global e por rota, Open Graph, Twitter Card, Instagram social tags e favicon da marca.
- Páginas institucionais `/sobre`, `/galeria`, `/faq` e `/contato`; navegação atualizada para as novas rotas.
- Página `/unidades` e `StoreCard` com dados reais do Sanity, WhatsApp, horários, avisos e mapas individuais.
- Página `/corte-a-laser` com serviço exclusivo da unidade Eldorado.
- Página dinâmica `/produto/[slug]` com galeria, detalhes, disponibilidade por loja e WhatsApp.
- Catálogo em `/catalogo` com busca, filtros por categoria/unidade e cards de produtos.
- Home conectada ao Sanity para exibir produtos com `destaque: true`, hero institucional e `FeatureStrip`.
- Studio com os tipos `produto`, `loja` e `categoria` registrados explicitamente.
- Header responsivo com navegação espaçada, menu mobile, WhatsApp por unidade e Footer institucional.
- `.env.example`, documentação de desenvolvimento, Sanity Studio e deploy na Vercel.

- (2026-08-19) Adicionado o schema Sanity `fotoGaleria` com imagem, título, descrição e
  ordem. `/galeria` agora consulta fotos publicadas, ordena por ordem e usa
  `ImagePlaceholder` como fallback; fotos têm zoom/overlay no desktop e informação
  acessível no toque e em telas pequenas.
- (2026-08-19) Melhorado o feedback dos links de disponibilidade por loja com transição
  suave, escala no hover, sombra e estado pressionado para dispositivos touch.

## [0.1.0] - 2026-08-05

### Adicionado

- Estrutura inicial do catálogo institucional com Next.js 14, TypeScript, Tailwind CSS e ESLint.
- Integração do Sanity CMS, Studio incorporado em `/studio`, schemas de produtos, lojas e categorias e consultas para o catálogo.
- Script idempotente para cadastrar as unidades Eldorado e BH Centro no dataset.
- Identidade visual, tipografias, `ImagePlaceholder` reutilizável e dependência `lucide-react`.
