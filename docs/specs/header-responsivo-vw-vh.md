# Especificação Técnica: Header e Tipografia Responsivos com `vw` / `vh`

## 1. Visão Geral e Objetivo

Corrigir quebras de linha, compressão e desalinhamento do cabeçalho no **iPad 6** (`1024×768` paisagem e `768×1024` retrato) e demais resoluções, migrando dimensões, espaçamentos e tipografia para unidades proporcionais de viewport (`vw` e `vh`) encapsuladas com `clamp()`.

## 2. Arquitetura e Componentes

- **[style.css](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/style.css)**
  - `html`: adicionado `-webkit-text-size-adjust: 100%; text-size-adjust: 100%;` para impedir o Safari do iPadOS de inflar textos automaticamente ao rotacionar a tela.
  - `.grid-container`, `.section-block`, `.section-grid`, `.section-sidebar`, `.section-body`: margens internas, gaps e deslocamento sticky proporcionais em `vw`/`vh`.
  - `.header-bar`, `.brand-lockup`, `.site-nav`, `.nav-actions`, `.nav-cta`, `.fullscreen-btn`: altura (`clamp(56px, 7.8vh, 72px)`), fontes (`vw`), paddings e gaps fluidos com `white-space: nowrap` e `flex-shrink: 0` em todos os itens.
  - `@media (max-width: 1180px)` (faixa do iPad 6 paisagem `1024px`): oculta os prefixos decorativos `.brand-code` e `.nav-num` para garantir folga horizontal sem comprimir os rótulos.
  - `@media (max-width: 960px)` (faixa do iPad 6 retrato `768px` e mobile): ancora `.site-nav` em `top: 100%` com `max-height: calc(100vh - clamp(56px, 7.8vh, 72px))` e restaura `.brand-code`, `.nav-num` e fontes maiores para toque.

## 3. Fluxo de Renderização

1. O navegador calcula altura do cabeçalho em `vh` e escala de fontes/gaps em `vw`, respeitando pisos e tetos via `clamp()`.
2. Em desktop (`> 1180px`), todos os itens (marca + código + 7 links numerados + CTA + botão tela cheia) permanecem em linha única.
3. Em tablets paisagem (`961px–1180px`, incluindo iPad 6 `1024px`), os metadados numéricos do header são ocultados e os espaçamentos encolhem proporcionalmente em `vw`, eliminando qualquer quebra de linha.
4. Em tablets retrato e mobile (`<= 960px`, incluindo iPad 6 `768px`), o menu retrátil abre colado na base do header (`top: 100%`) com rolagem interna caso ultrapasse `100vh`.

## 4. O Porquê das Decisões (Trade-offs)

- **`clamp(min, vw/vh, max)` em vez de `vw`/`vh` puros:** Usar `vw`/`vh` puros sem limites deixa textos microscópicos em celulares ou gigantes em monitores ultrawide; `clamp()` preserva proporcionalidade por viewport mantendo legibilidade e área de toque mínima (`>= 34px`–`42px`).
- **`white-space: nowrap` + ocultação de `.brand-code`/`.nav-num` entre `961px` e `1180px`:** No iPad 6 paisagem (`1024px`), 7 links + marca + 2 botões de ação ultrapassavam `960px` úteis; remover apenas os índices secundários nessa faixa mantém todos os destinos visíveis em 1 linha sem recorrer a menu hambúrguer em paisagem.
- **`-webkit-text-size-adjust: 100%`:** Evita bug clássico do Safari iOS/iPadOS que distorce o tamanho da fonte no cabeçalho ao alternar retrato ↔ paisagem.

## 5. Pontos de Atenção e Evoluções Futuras

- Caso novos links sejam adicionados ao `<nav>`, avaliar elevar o breakpoint do menu retrátil de `960px` para `1080px` para preservar folga em telas de 1024px.
