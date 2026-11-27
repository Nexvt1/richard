# Player de Animação — Tela Cheia com Botão de Loop (Desktop & iPad 6)

## Visão Geral e Objetivo
Implementar controles customizados no player de vídeo da seção **05 / Animação** (`#animViewport`) com botão de **Loop** acessível diretamente na interface de tela cheia e totalmente compatível com **iPad 6 (iPadOS / Safari WebKit)** e navegadores desktop.

## Arquitetura e Componentes
- **[index.html](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/index.html)**:
  - `<video id="animVideoPlayer" playsinline webkit-playsinline>`: remove `controls` nativos para evitar que o iPadOS abra o `AVPlayerViewController` (que impede renderização de botões HTML customizados).
  - `#videoFsTopbar` + `#videoFsLoopBtn`: barra superior exibida exclusivamente no modo tela cheia com pílula de `Loop: OFF / ON` (`fa-solid fa-repeat`).
  - `#videoControls`: barra inferior customizada com Play/Pause, Mute, barra de progresso (`#videoSeekBar`), tempo, botão `#videoLoopBtn` e botão de tela cheia `#videoFullscreenBtn`.
- **[style.css](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/style.css)**:
  - Estilização de alto contraste alinhada à paleta editorial (`--bg-ink`, `--richard-cyan`, `--font-mono`).
  - Alvos táteis mínimos de `44×44px` em tela cheia e respeito a `env(safe-area-inset-top/bottom)` para iPad.
  - Regras unificadas para `:fullscreen`, `:-webkit-full-screen`, `.is-video-fullscreen` e `.is-pseudo-fullscreen` (`position: fixed; inset: 0; height: 100dvh; z-index: 9999`).
- **[script.js](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/script.js)**:
  - Controlador do player customizado com sincronização de estado entre `#videoLoopBtn` e `#videoFsLoopBtn`.
  - Gerenciamento de tela cheia no container `#animViewport` (`requestFullscreen` / `webkitRequestFullscreen`) com fallback automático para pseudo-fullscreen.
  - Auto-ocultação dos controles após 3s de reprodução em tela cheia, reexibidos ao toque (`touchstart`), movimento do mouse ou pausa.

## Fluxo de Execução
1. **Ativação da Tela Cheia do Vídeo**:
   - Usuário toca/clica em `#videoFullscreenBtn`.
   - Se a página inteira já estiver em fullscreen (`document.documentElement`), ativa `.is-pseudo-fullscreen` sobre a viewport sem sair da tela cheia da página.
   - Caso contrário, tenta `animViewport.requestFullscreen()` / `webkitRequestFullscreen()`. Se não suportado ou rejeitado (ex.: Chrome no iPadOS), ativa `.is-pseudo-fullscreen`.
2. **Ativação do Loop**:
   - Usuário toca/clica em `#videoFsLoopBtn` (barra superior em tela cheia) ou `#videoLoopBtn` (barra inferior).
   - `setLoopState(!isLooping)` atualiza `animVideoPlayer.loop`, `aria-pressed`, classes `.is-active` e rótulos de ambos os botões.
   - Ao finalizar o vídeo (`ended`), se `isLooping` estiver ativo, executa fallback `currentTime = 0` + `play()` para garantir repetição contínua em versões mais antigas do WebKit no iPad 6.
3. **Saída da Tela Cheia**:
   - Toque em `#videoFullscreenBtn` (ícone `fa-compress`) ou tecla `Escape` encerra o modo nativo ou remove `.is-pseudo-fullscreen`.

## O Porquê das Decisões
- **Por que substituir `controls` nativos por player customizado no container `#animViewport`?**
  - No iPadOS/Safari, o botão fullscreen do `<video controls>` nativo aciona o player do sistema operacional (`AVPlayerViewController`), onde nenhum botão HTML customizado (como Loop) pode ser exibido. Colocar o container `#animViewport` em fullscreen mantém todos os controles HTML visíveis e interativos.
- **Por que incluir fallback `.is-pseudo-fullscreen`?**
  - No iPad 6, o Safari suporta `webkitRequestFullscreen` em containers, mas navegadores alternativos (Chrome/Edge no iPadOS) e WebViews não expõem a Fullscreen API. O fallback CSS garante funcionamento em 100% dos cenários, inclusive quando a página já está em tela cheia pelo botão do cabeçalho.
- **Por que redundar `video.loop` com listener `ended`?**
  - Evita falhas conhecidas do WebKit móvel ao alternar a propriedade `loop` durante a reprodução ativa.

## Pontos de Atenção e Evoluções Futuras
- Caso novas animações sejam adicionadas ao `animationsCatalog`, o título da barra superior (`#videoFsTitle`) já é atualizado automaticamente por `selectAnimation()`.
- Possível evolução: persistir a preferência de loop em `localStorage` ou adicionar atalho de teclado (`L` para loop, `Espaço` para play/pause).
