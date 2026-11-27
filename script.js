document.querySelectorAll('a[href="#topo"]').forEach((topLink) => {
  topLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// Tela Cheia (Desktop + iPad 6 / iPadOS Safari WebKit)
const fullscreenBtn = document.getElementById('fullscreenBtn');

if (fullscreenBtn) {
  let toastTimeout = null;

  function getFullscreenElement() {
    return (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement ||
      null
    );
  }

  function showFullscreenToast(message) {
    let toast = document.getElementById('fullscreenToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'fullscreenToast';
      toast.className = 'fullscreen-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('visible');

    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }
    toastTimeout = setTimeout(() => {
      toast.classList.remove('visible');
    }, 4500);
  }

  function updateFullscreenUI() {
    const isFs = Boolean(getFullscreenElement());
    const icon = fullscreenBtn.querySelector('i');

    fullscreenBtn.classList.toggle('is-fullscreen', isFs);
    fullscreenBtn.setAttribute('aria-pressed', String(isFs));
    fullscreenBtn.setAttribute(
      'aria-label',
      isFs ? 'Sair da tela cheia' : 'Ativar tela cheia'
    );
    fullscreenBtn.setAttribute(
      'title',
      isFs ? 'Sair da tela cheia' : 'Tela cheia'
    );

    if (icon) {
      icon.classList.toggle('fa-expand', !isFs);
      icon.classList.toggle('fa-compress', isFs);
    }
  }

  function enterFullscreen() {
    const el = document.documentElement;
    const requestFn =
      el.requestFullscreen ||
      el.webkitRequestFullscreen ||
      el.mozRequestFullScreen ||
      el.msRequestFullscreen;

    if (!requestFn) {
      showFullscreenToast(
        'Tela cheia não suportada neste navegador. No iPad, abra no Safari ou use "Adicionar à Tela de Início".'
      );
      return;
    }

    try {
      const result = requestFn.call(el);
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          showFullscreenToast(
            'Não foi possível ativar tela cheia. No iPad, abra no Safari para usar tela cheia.'
          );
        });
      }
    } catch {
      showFullscreenToast(
        'Não foi possível ativar tela cheia neste navegador.'
      );
    }
  }

  function exitFullscreen() {
    const exitFn =
      document.exitFullscreen ||
      document.webkitExitFullscreen ||
      document.webkitCancelFullScreen ||
      document.mozCancelFullScreen ||
      document.msExitFullscreen;

    if (!exitFn) return;

    try {
      const result = exitFn.call(document);
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } catch {
      // Ignora erro caso já tenha saído da tela cheia
    }
  }

  fullscreenBtn.addEventListener('click', () => {
    if (navLinks) {
      navLinks.classList.remove('open');
    }

    if (getFullscreenElement()) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  });

  [
    'fullscreenchange',
    'webkitfullscreenchange',
    'mozfullscreenchange',
    'MSFullscreenChange'
  ].forEach((eventName) => {
    document.addEventListener(eventName, updateFullscreenUI);
  });

  ['fullscreenerror', 'webkitfullscreenerror'].forEach((eventName) => {
    document.addEventListener(eventName, () => {
      updateFullscreenUI();
      showFullscreenToast(
        'Não foi possível ativar tela cheia. No iPad, utilize o navegador Safari.'
      );
    });
  });

  updateFullscreenUI();
}

const explorerTabs = document.querySelectorAll('.explorer-tab');
const explorerPanes = document.querySelectorAll('.explorer-pane');

explorerTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.getAttribute('data-tab');

    explorerTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    explorerPanes.forEach((p) => p.classList.remove('active'));

    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const activePane = document.getElementById(`tab-${target}`);
    if (activePane) {
      activePane.classList.add('active');
    }
  });
});

const monitorButtons = document.querySelectorAll('.monitor-btn');
const tvSubtitle = document.getElementById('tvSubtitle');
const vinhetaIndexLabel = document.getElementById('vinhetaIndexLabel');

monitorButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    monitorButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const quote = btn.getAttribute('data-quote');
    const idx = btn.getAttribute('data-index');

    if (tvSubtitle && quote) {
      tvSubtitle.textContent = quote;
    }
    if (vinhetaIndexLabel && idx) {
      vinhetaIndexLabel.textContent = `VINHETA ${idx}`;
    }
  });
});

const copyCanvaLinkBtn = document.getElementById('copyCanvaLinkBtn');
if (copyCanvaLinkBtn) {
  copyCanvaLinkBtn.addEventListener('click', async () => {
    const link = copyCanvaLinkBtn.getAttribute('data-link');
    try {
      await navigator.clipboard.writeText(link);
      const originalText = copyCanvaLinkBtn.textContent;
      copyCanvaLinkBtn.textContent = 'Link copiado';
      setTimeout(() => {
        copyCanvaLinkBtn.textContent = originalText;
      }, 2000);
    } catch {
      window.open(link, '_blank');
    }
  });
}

const animationsCatalog = {
  ep1: {
    code: 'ARQUIVO: RICHARD_VINHETA_01.MP4',
    kicker: 'VINHETA EDUCATIVA 01 / 01',
    title: 'Animação 01 — O Ambiente Compartilhado',
    desc: 'Richard está em sua rotina quando a fumaça de terceiros invade o espaço coletivo, demonstrando como ocorre a inalação involuntária.',
    src: 'assets/animacao-01.mp4',
    downloadName: 'O-Mundo-de-Richard-Animacao-01.mp4'
  }
};

const animTabs = document.querySelectorAll('.anim-tab');
const animStageCode = document.getElementById('animStageCode');
const animViewport = document.getElementById('animViewport');
const animVideoPlayer = document.getElementById('animVideoPlayer');
const animVideoSource = document.getElementById('animVideoSource');
const animPlaceholder = document.getElementById('animPlaceholder');
const animPlaceholderTitle = document.getElementById('animPlaceholderTitle');
const animPlaceholderHint = document.getElementById('animPlaceholderHint');
const animActiveKicker = document.getElementById('animActiveKicker');
const animActiveTitle = document.getElementById('animActiveTitle');
const animActiveDesc = document.getElementById('animActiveDesc');
const animDownloadPrimary = document.getElementById('animDownloadPrimary');
const videoFsTitle = document.getElementById('videoFsTitle');

function hideAnimPlaceholder() {
  if (animPlaceholder) animPlaceholder.hidden = true;
}

function showAnimPlaceholder() {
  if (animPlaceholder) animPlaceholder.hidden = false;
}

function selectAnimation(animKey) {
  const item = animationsCatalog[animKey];
  if (!item) return;

  animTabs.forEach((tab) => {
    const isMatch = tab.getAttribute('data-anim') === animKey;
    tab.classList.toggle('active', isMatch);
    tab.setAttribute('aria-selected', String(isMatch));
  });

  if (animStageCode) animStageCode.textContent = item.code;
  if (animActiveKicker) animActiveKicker.textContent = item.kicker;
  if (animActiveTitle) animActiveTitle.textContent = item.title;
  if (animActiveDesc) animActiveDesc.textContent = item.desc;
  if (videoFsTitle) videoFsTitle.textContent = item.title;
  if (animPlaceholderTitle) animPlaceholderTitle.textContent = item.title;
  if (animPlaceholderHint) {
    animPlaceholderHint.innerHTML = `Coloque o arquivo <code>${item.src}</code> na pasta do projeto para visualizar no player.`;
  }

  if (animDownloadPrimary) {
    animDownloadPrimary.href = item.src;
    animDownloadPrimary.setAttribute('download', item.downloadName);
  }

  if (animVideoPlayer && animVideoSource) {
    hideAnimPlaceholder();
    animVideoSource.src = item.src;
    animVideoPlayer.load();
  }
}

if (animVideoPlayer) {
  if (animVideoPlayer.readyState >= 1) {
    hideAnimPlaceholder();
  }

  animVideoPlayer.addEventListener('loadedmetadata', hideAnimPlaceholder);
  animVideoPlayer.addEventListener('loadeddata', hideAnimPlaceholder);
  animVideoPlayer.addEventListener('canplay', hideAnimPlaceholder);
  animVideoPlayer.addEventListener('error', showAnimPlaceholder);
}

if (animVideoSource) {
  animVideoSource.addEventListener('error', showAnimPlaceholder);
}

animTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const animKey = tab.getAttribute('data-anim');
    selectAnimation(animKey);
  });
});

// Player customizado com Tela Cheia + Loop compatível com iPad 6 (iPadOS Safari/WebKit)
if (animViewport && animVideoPlayer) {
  const videoCenterPlayBtn = document.getElementById('videoCenterPlayBtn');
  const videoPlayPauseBtn = document.getElementById('videoPlayPauseBtn');
  const videoMuteBtn = document.getElementById('videoMuteBtn');
  const videoSeekBar = document.getElementById('videoSeekBar');
  const videoTimeDisplay = document.getElementById('videoTimeDisplay');
  const videoLoopBtn = document.getElementById('videoLoopBtn');
  const videoFsLoopBtn = document.getElementById('videoFsLoopBtn');
  const videoFullscreenBtn = document.getElementById('videoFullscreenBtn');

  let isLooping = false;
  let isPseudoFullscreen = false;
  let isSeeking = false;
  let controlsHideTimer = null;

  function getActiveFullscreenEl() {
    return (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement ||
      null
    );
  }

  function isVideoInFullscreen() {
    return isPseudoFullscreen || getActiveFullscreenEl() === animViewport;
  }

  function formatVideoTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function updateTimeUI() {
    const current = animVideoPlayer.currentTime || 0;
    const duration = animVideoPlayer.duration || 0;
    if (videoTimeDisplay) {
      videoTimeDisplay.textContent = `${formatVideoTime(current)} / ${formatVideoTime(duration)}`;
    }
    if (videoSeekBar && !isSeeking && duration > 0) {
      videoSeekBar.value = String((current / duration) * 100);
    }
  }

  function updatePlayUI() {
    const playing = !animVideoPlayer.paused && !animVideoPlayer.ended;
    animViewport.classList.toggle('is-playing', playing);
    if (videoPlayPauseBtn) {
      const icon = videoPlayPauseBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-play', !playing);
        icon.classList.toggle('fa-pause', playing);
      }
      videoPlayPauseBtn.setAttribute('aria-label', playing ? 'Pausar' : 'Reproduzir');
    }
    if (!playing) {
      showControlsTemporarily(false);
    } else if (isVideoInFullscreen()) {
      showControlsTemporarily(true);
    }
  }

  function updateMuteUI() {
    if (!videoMuteBtn) return;
    const muted = animVideoPlayer.muted || animVideoPlayer.volume === 0;
    const icon = videoMuteBtn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-volume-xmark', muted);
      icon.classList.toggle('fa-volume-high', !muted);
    }
    videoMuteBtn.setAttribute('aria-label', muted ? 'Ativar áudio' : 'Silenciar');
  }

  function setLoopState(enabled) {
    isLooping = Boolean(enabled);
    animVideoPlayer.loop = isLooping;

    if (videoLoopBtn) {
      videoLoopBtn.classList.toggle('is-active', isLooping);
      videoLoopBtn.setAttribute('aria-pressed', String(isLooping));
      videoLoopBtn.setAttribute(
        'aria-label',
        isLooping ? 'Desativar loop do vídeo' : 'Ativar loop do vídeo'
      );
      const label = videoLoopBtn.querySelector('.vc-btn-label');
      if (label) label.textContent = isLooping ? 'Loop ON' : 'Loop';
    }

    if (videoFsLoopBtn) {
      videoFsLoopBtn.classList.toggle('is-active', isLooping);
      videoFsLoopBtn.setAttribute('aria-pressed', String(isLooping));
      videoFsLoopBtn.setAttribute(
        'aria-label',
        isLooping ? 'Desativar loop do vídeo' : 'Ativar loop do vídeo'
      );
      const label = videoFsLoopBtn.querySelector('span');
      if (label) label.textContent = isLooping ? 'Loop: ON' : 'Loop: OFF';
    }
  }

  function showControlsTemporarily(autoHide = true) {
    animViewport.classList.remove('controls-hidden');
    if (controlsHideTimer) {
      clearTimeout(controlsHideTimer);
      controlsHideTimer = null;
    }
    if (autoHide && isVideoInFullscreen() && !animVideoPlayer.paused) {
      controlsHideTimer = setTimeout(() => {
        if (isVideoInFullscreen() && !animVideoPlayer.paused) {
          animViewport.classList.add('controls-hidden');
        }
      }, 3000);
    }
  }

  function updateVideoFullscreenUI() {
    const fsActive = isVideoInFullscreen();
    animViewport.classList.toggle('is-video-fullscreen', fsActive);
    animViewport.classList.toggle('is-pseudo-fullscreen', isPseudoFullscreen);
    document.body.classList.toggle('video-pseudo-fs-open', isPseudoFullscreen);

    if (videoFullscreenBtn) {
      const icon = videoFullscreenBtn.querySelector('i');
      videoFullscreenBtn.setAttribute('aria-pressed', String(fsActive));
      videoFullscreenBtn.setAttribute(
        'aria-label',
        fsActive ? 'Sair da tela cheia do vídeo' : 'Tela cheia do vídeo'
      );
      videoFullscreenBtn.setAttribute(
        'title',
        fsActive ? 'Sair da tela cheia' : 'Tela cheia'
      );
      if (icon) {
        icon.classList.toggle('fa-expand', !fsActive);
        icon.classList.toggle('fa-compress', fsActive);
      }
    }

    showControlsTemporarily(fsActive && !animVideoPlayer.paused);
  }

  function enterPseudoFullscreen() {
    isPseudoFullscreen = true;
    updateVideoFullscreenUI();
  }

  function exitPseudoFullscreen() {
    isPseudoFullscreen = false;
    updateVideoFullscreenUI();
  }

  function enterVideoFullscreen() {
    const currentFs = getActiveFullscreenEl();

    // Se a página inteira já estiver em tela cheia (ex.: botão do topo no iPad),
    // expande o container do vídeo sobre a viewport sem sair da tela cheia da página.
    if (currentFs && currentFs !== animViewport) {
      enterPseudoFullscreen();
      return;
    }

    const requestFn =
      animViewport.requestFullscreen ||
      animViewport.webkitRequestFullscreen ||
      animViewport.mozRequestFullScreen ||
      animViewport.msRequestFullscreen;

    if (!requestFn) {
      enterPseudoFullscreen();
      return;
    }

    try {
      const result = requestFn.call(animViewport);
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          enterPseudoFullscreen();
        });
      }
    } catch {
      enterPseudoFullscreen();
    }
  }

  function exitVideoFullscreen() {
    if (isPseudoFullscreen) {
      exitPseudoFullscreen();
      return;
    }

    const exitFn =
      document.exitFullscreen ||
      document.webkitExitFullscreen ||
      document.webkitCancelFullScreen ||
      document.mozCancelFullScreen ||
      document.msExitFullscreen;

    if (exitFn && getActiveFullscreenEl() === animViewport) {
      try {
        const result = exitFn.call(document);
        if (result && typeof result.catch === 'function') {
          result.catch(() => {});
        }
      } catch {
        // Ignora erro ao sair
      }
    }
  }

  function togglePlay() {
    if (animVideoPlayer.paused || animVideoPlayer.ended) {
      animVideoPlayer.play().catch(() => {});
    } else {
      animVideoPlayer.pause();
    }
  }

  if (videoCenterPlayBtn) {
    videoCenterPlayBtn.addEventListener('click', togglePlay);
  }
  if (videoPlayPauseBtn) {
    videoPlayPauseBtn.addEventListener('click', togglePlay);
  }

  animVideoPlayer.addEventListener('click', () => {
    if (isVideoInFullscreen() && animViewport.classList.contains('controls-hidden')) {
      showControlsTemporarily(true);
      return;
    }
    togglePlay();
  });

  if (videoMuteBtn) {
    videoMuteBtn.addEventListener('click', () => {
      animVideoPlayer.muted = !animVideoPlayer.muted;
      updateMuteUI();
      showControlsTemporarily(true);
    });
  }

  if (videoSeekBar) {
    videoSeekBar.addEventListener('input', () => {
      isSeeking = true;
      const duration = animVideoPlayer.duration || 0;
      if (duration > 0) {
        animVideoPlayer.currentTime = (Number(videoSeekBar.value) / 100) * duration;
      }
      showControlsTemporarily(true);
    });
    videoSeekBar.addEventListener('change', () => {
      isSeeking = false;
    });
  }

  if (videoLoopBtn) {
    videoLoopBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setLoopState(!isLooping);
      showControlsTemporarily(true);
    });
  }

  if (videoFsLoopBtn) {
    videoFsLoopBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setLoopState(!isLooping);
      showControlsTemporarily(true);
    });
  }

  if (videoFullscreenBtn) {
    videoFullscreenBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isVideoInFullscreen()) {
        exitVideoFullscreen();
      } else {
        enterVideoFullscreen();
      }
    });
  }

  // Fallback explícito de loop no evento ended (garante repetição contínua no iPadOS WebKit)
  animVideoPlayer.addEventListener('ended', () => {
    if (isLooping) {
      animVideoPlayer.currentTime = 0;
      animVideoPlayer.play().catch(() => {});
    } else {
      updatePlayUI();
    }
  });

  animVideoPlayer.addEventListener('play', updatePlayUI);
  animVideoPlayer.addEventListener('pause', updatePlayUI);
  animVideoPlayer.addEventListener('timeupdate', updateTimeUI);
  animVideoPlayer.addEventListener('loadedmetadata', updateTimeUI);
  animVideoPlayer.addEventListener('volumechange', updateMuteUI);

  animViewport.addEventListener('mousemove', () => {
    if (isVideoInFullscreen()) {
      showControlsTemporarily(true);
    }
  });

  animViewport.addEventListener(
    'touchstart',
    () => {
      if (isVideoInFullscreen()) {
        showControlsTemporarily(true);
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isPseudoFullscreen) {
      exitPseudoFullscreen();
    }
  });

  [
    'fullscreenchange',
    'webkitfullscreenchange',
    'mozfullscreenchange',
    'MSFullscreenChange'
  ].forEach((eventName) => {
    document.addEventListener(eventName, updateVideoFullscreenUI);
  });

  setLoopState(false);
  updateMuteUI();
  updatePlayUI();
  updateTimeUI();
}

const quizQuestions = [
  {
    question: 'O que caracteriza o Tabagismo Passivo?',
    options: [
      'A. Fumar apenas ocasionalmente em eventos sociais.',
      'B. A inalação involuntária da fumaça de derivados do tabaco ou fumígenos por pessoas que não fumam.',
      'C. Sentir o odor residual de cigarro apagado em tecidos.',
      'D. O consumo exclusivo de cigarros com filtro em locais fechados.'
    ],
    correctIndex: 1,
    explanation: 'O tabagismo passivo ocorre quando não fumantes inalam involuntariamente a fumaça presente no mesmo ambiente.'
  },
  {
    question: 'Como e onde ocorre o Tabagismo Passivo?',
    options: [
      'A. Exclusivamente em salas sem janelas.',
      'B. Apenas dentro de veículos fechados.',
      'C. Quando um não fumante inala involuntariamente a fumaça presente tanto em ambientes fechados quanto abertos.',
      'D. Deixa de ocorrer se houver ventilador ligado no recinto.'
    ],
    correctIndex: 2,
    explanation: 'Tanto em locais fechados quanto em ambientes abertos próximos a fumantes, a fumaça se espalha e é inalada por quem está ao redor.'
  },
  {
    question: 'Qual é a proposta central do projeto "O Mundo de Richard"?',
    options: [
      'A. Produzir animações didáticas contra o tabagismo passivo inspiradas nas propagandas educativas dos intervalos da Globo.',
      'B. Publicar um relatório técnico restrito a profissionais de saúde.',
      'C. Desenvolver uma campanha apenas em texto impresso.',
      'D. Abordar somente fumantes ativos de longa data.'
    ],
    correctIndex: 0,
    explanation: 'O projeto utiliza animações curtas e didáticas baseadas no formato clássico de intervalo comercial educativo da TV.'
  },
  {
    question: 'Em relação à fumaça liberada no ambiente, é correto afirmar que:',
    options: [
      'A. Dissolve-se imediatamente no ar sem oferecer risco.',
      'B. Contém milhares de substâncias tóxicas e dezenas de compostos cancerígenos.',
      'C. Afeta apenas quem realiza a tragada direta.',
      'D. É filtrada integralmente antes de sair pela ponta acesa.'
    ],
    correctIndex: 1,
    explanation: 'A fumaça liberada no ambiente carrega mais de 4.700 substâncias tóxicas e mais de 50 compostos cancerígenos.'
  }
];

let currentQuestionIndex = 0;
let quizScore = 0;

const quizQuestionCounter = document.getElementById('quizQuestionCounter');
const quizProgressFill = document.getElementById('quizProgressFill');
const quizQuestionText = document.getElementById('quizQuestionText');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const quizFeedbackText = document.getElementById('quizFeedbackText');
const quizNextBtn = document.getElementById('quizNextBtn');

function renderQuestion() {
  const q = quizQuestions[currentQuestionIndex];
  const numStr = String(currentQuestionIndex + 1).padStart(2, '0');
  const totalStr = String(quizQuestions.length).padStart(2, '0');

  quizQuestionCounter.textContent = `QUESTÃO ${numStr} / ${totalStr}`;
  quizProgressFill.style.width = `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;
  quizQuestionText.textContent = q.question;
  quizOptions.innerHTML = '';
  quizFeedback.hidden = true;

  q.options.forEach((optText, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.textContent = optText;
    btn.addEventListener('click', () => handleAnswer(index, btn));
    quizOptions.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, clickedBtn) {
  const q = quizQuestions[currentQuestionIndex];
  const allBtns = quizOptions.querySelectorAll('.quiz-option-btn');

  allBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) {
      btn.classList.add('correct');
    }
  });

  if (selectedIndex === q.correctIndex) {
    quizScore++;
    quizFeedbackText.innerHTML = `<strong>Resposta correta.</strong> ${q.explanation}`;
  } else {
    clickedBtn.classList.add('wrong');
    quizFeedbackText.innerHTML = `<strong>Resposta incorreta.</strong> ${q.explanation}`;
  }

  quizNextBtn.textContent =
    currentQuestionIndex < quizQuestions.length - 1 ? 'Próxima questão →' : 'Ver resultado final →';
  quizFeedback.hidden = false;
}

if (quizNextBtn) {
  quizNextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      renderQuestion();
    } else {
      showQuizSummary();
    }
  });
}

function showQuizSummary() {
  quizQuestionCounter.textContent = 'RESULTADO FINAL';
  quizProgressFill.style.width = '100%';
  quizQuestionText.textContent = `Pontuação: ${quizScore} de ${quizQuestions.length} questões corretas.`;
  quizOptions.innerHTML = `
    <div style="padding: 1.25rem; border: 1.5px solid #0d0f12; background: #f6f5f0; font-size: 0.95rem;">
      Revisão concluída. O objetivo do projeto <strong>O Mundo de Richard</strong> é tornar esses dados acessíveis a todos através da animação.
    </div>
  `;
  quizFeedbackText.textContent = 'Deseja reiniciar o questionário?';
  quizNextBtn.textContent = 'Reiniciar teste ↺';
  quizNextBtn.onclick = () => {
    currentQuestionIndex = 0;
    quizScore = 0;
    quizNextBtn.onclick = null;
    renderQuestion();
  };
}

renderQuestion();

const toggleEditTeamBtn = document.getElementById('toggleEditTeamBtn');
const editableMembers = document.querySelectorAll('.editable-member, .editable-role');
let isEditingTeam = false;

editableMembers.forEach((el, idx) => {
  const saved = localStorage.getItem(`richard_team_field_${idx}`);
  if (saved) {
    el.textContent = saved;
  }
});

if (toggleEditTeamBtn) {
  toggleEditTeamBtn.addEventListener('click', () => {
    isEditingTeam = !isEditingTeam;
    editableMembers.forEach((el, idx) => {
      el.setAttribute('contenteditable', String(isEditingTeam));
      if (!isEditingTeam) {
        localStorage.setItem(`richard_team_field_${idx}`, el.textContent.trim());
      }
    });

    toggleEditTeamBtn.textContent = isEditingTeam
      ? 'Salvar alterações'
      : 'Editar integrantes';
  });
}
