# Especificação Técnica: QR Code na Seção 07 (Equipe)

## 1. Visão Geral e Objetivo

Adicionar um cartão de QR Code apontando para `https://nexvt1.github.io/richard/` no espaço abaixo do título e subtítulo da seção **07 / CRÉDITOS** (`#equipe`), permitindo acesso rápido pelo celular durante apresentações.

## 2. Arquitetura e Componentes

- **[qr-site-richard.svg](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/assets/qr-site-richard.svg):** Asset vetorial local (SVG) gerado com alto contraste (`#0d0f12` sobre `#ffffff`) apontando para `https://nexvt1.github.io/richard/`.
- **[index.html](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/index.html):** Bloco `<figure class="team-qr-card">` inserido em `#equipe .section-sidebar`, logo abaixo de `.section-summary`, contendo cabeçalho mono, imagem SVG com `loading="lazy"` e link clicável no rodapé do card.
- **[style.css](file:///C:/Users/João%20Boaventura/Documents/Projetos/richard/style.css):** Estilização editorial `.team-qr-card` seguindo o padrão visual do site (borda `1.5px solid var(--rule-strong)`, largura fluida `clamp(180px, 18vw, 230px)`, fundo branco dedicado no QR para máxima leitura por câmeras).

## 3. Fluxo de Execução

1. Ao rolar até `#equipe`, a coluna esquerda (`.section-sidebar`) exibe o índice, título, subtítulo e o cartão `.team-qr-card` com o QR Code.
2. O público aponta a câmera do celular para o QR Code (ou clica no link `nexvt1.github.io/richard ↗`) e abre diretamente o site publicado.

## 4. O Porquê das Decisões (Trade-offs)

- **SVG estático local em `assets/` em vez de API externa em tempo real:** Elimina dependência de rede externa (evitando falha em Wi-Fi restrito durante apresentações) e garante nitidez perfeita em telas Retina (iPad 6) e projeções.
- **Fundo `#ffffff` puro na moldura `.team-qr-frame`:** Garante contraste máximo para leitura instantânea por qualquer câmera, mantendo a moldura integrada à paleta editorial (`--bg-tinted`, `--bg-ink`, `--richard-cyan`).

## 5. Pontos de Atenção e Evoluções Futuras

- Caso a URL pública do projeto mude no futuro, regenerar `assets/qr-site-richard.svg` e atualizar o `href` em `.team-qr-caption`.
