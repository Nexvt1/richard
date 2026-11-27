# Especificação Técnica: Botão de Tela Cheia (Desktop & iPad 6)

## 1. Visão Geral e Objetivo

Adicionar um botão de alternância de tela cheia (apenas ícone, utilizando Font Awesome) no canto superior direito do cabeçalho, imediatamente ao lado do botão **Apresentação Canva**, com suporte total a navegadores desktop e ao **iPad 6ª geração** (iPadOS / Safari WebKit).

## 2. Arquitetura e Componentes

- **[index.html](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/index.html)**
  - Inclusão do CDN do **Font Awesome 6.5.2** (`all.min.css`) para os ícones `fa-expand` e `fa-compress`.
  - Meta tags `apple-mobile-web-app-capable` e `apple-mobile-web-app-status-bar-style` para suporte a modo tela cheia/standalone no iPadOS.
  - Agrupamento `.nav-actions` dentro de `.site-nav` contendo `.nav-cta` ("Apresentação Canva ↗") e `#fullscreenBtn`.
- **[style.css](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/style.css)**
  - Estilização editorial de `.fullscreen-btn` (40×40px, borda `1.5px solid var(--bg-ink)`, `touch-action: manipulation` para eliminar atraso de toque no iPad).
  - Regras `html:fullscreen` e `html:-webkit-full-screen` garantindo fundo `var(--bg-paper)` e rolagem fluida (`overflow-y: auto; -webkit-overflow-scrolling: touch;`) no WebKit do iPad.
  - Ajuste responsivo em `@media (max-width: 1180px)` para garantir alinhamento em linha única no iPad 6 em modo paisagem (`1024px`).
  - Estilo `.fullscreen-toast` para feedback não intrusivo caso o navegador bloqueie a API.
- **[script.js](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/script.js)**
  - Controlador cross-browser de Fullscreen com fallback de prefixos WebKit (`webkitRequestFullscreen`, `webkitExitFullscreen`, `webkitFullscreenElement`, `webkitfullscreenchange`, `webkitfullscreenerror`).

## 3. Fluxo de Execução

1. **Gatilho:** Usuário clica/toca em `#fullscreenBtn` (execução síncrona no gesto do usuário, exigência do WebKit no iPadOS).
2. **Fechamento do menu mobile:** Se o menu retrátil (`.site-nav.open`) estiver aberto (ex.: iPad em modo retrato), é fechado automaticamente.
3. **Verificação de estado:** `getFullscreenElement()` verifica `document.fullscreenElement` e equivalentes prefixados (`webkit`, `moz`, `ms`).
4. **Ação:**
   - Fora de tela cheia → `enterFullscreen()` invoca `requestFullscreen` ou `webkitRequestFullscreen` em `document.documentElement`.
   - Em tela cheia → `exitFullscreen()` invoca `exitFullscreen` ou `webkitExitFullscreen`.
5. **Sincronização de UI:** Eventos `fullscreenchange` e `webkitfullscreenchange` atualizam o ícone (`fa-expand` ↔ `fa-compress`), `aria-pressed`, `aria-label`, `title` e classe `.is-fullscreen` — mesmo quando o usuário sai via botão nativo "X" do iPad ou tecla `ESC`.
6. **Tratamento de erro:** Se a API não existir ou rejeitar (ex.: navegador alternativo baseado em WKWebView restrito no iPad), exibe `.fullscreen-toast` orientando o uso do Safari ou "Adicionar à Tela de Início".

## 4. O Porquê das Decisões (Trade-offs)

- **Suporte explícito a prefixos `webkit*` sem assumir Promise:** O iPad 6 suporta até o iPadOS 17. Versões anteriores (iPadOS 12–16.3) exigem `webkitRequestFullscreen()` (que retorna `undefined`, não uma Promise) e disparam `webkitfullscreenchange`. Tratar ambos garante funcionamento em qualquer versão de iPadOS instalada no aparelho.
- **Alvo `document.documentElement` com `background-color` e `overflow-y: auto` em `:fullscreen` / `:-webkit-full-screen`:** No Safari do iPad, colocar o `<html>` em tela cheia sem fundo explícito exibe tela preta e pode travar a rolagem vertical; as regras CSS previnem ambos os bugs.
- **Área de toque mínima 40×40px + `touch-action: manipulation`:** Alinhado à altura de `.nav-cta`, mantém ergonomia de toque no iPad e evita zoom acidental por toque duplo.
- **Font Awesome via CDN (`cdnjs`):** Evita adicionar bundler ou assets locais pesados em um site estático hospedado no GitHub Pages.

## 5. Pontos de Atenção e Evoluções Futuras

- No iPad, o Fullscreen API nativo funciona no **Safari**. Caso o usuário abra em navegadores de terceiros (Chrome/Edge no iPadOS), a Apple impõe restrições no WKWebView; o toast orienta o usuário automaticamente.
- Em futuras evoluções, pode-se adicionar um `manifest.json` para experiência PWA completa quando salvo na Tela de Início do iPad.
