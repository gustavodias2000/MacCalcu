# Brainstorm de Design - Calculadora de Emagrecimento e Macronutrientes

## Abordagem 1: Minimalismo Científico Moderno
**Probabilidade: 0.08**

### Design Movement
Bauhaus contemporâneo com influência de design científico e data visualization

### Core Principles
- Clareza absoluta através da hierarquia visual rigorosa
- Dados como protagonistas, sem distrações visuais
- Precisão tipográfica e alinhamento perfeito
- Funcionalidade como estética

### Color Philosophy
- Paleta monocromática com acentos em azul profundo (não clichê)
- Branco puro para fundo (máxima legibilidade)
- Cinzas neutros para hierarquia (não tons frios/quentes)
- Acentos em verde-esmeralda para dados positivos, laranja para alertas
- Raciocínio: Transmite confiança, precisão e profissionalismo científico

### Layout Paradigm
- Grid assimétrico 3-coluna com quebras estratégicas
- Inputs no topo em coluna única (foco)
- Resultados em cards flutuantes com espaçamento generoso
- Gráficos em painel lateral fixo (sempre visível)
- Cardápio em accordion expansível

### Signature Elements
1. **Linhas divisórias minimalistas** - separadores sutis em cinza 10%
2. **Badges de status** - pequenos indicadores circulares com cores semânticas
3. **Tipografia de contraste** - números grandes em peso 700, labels em peso 400

### Interaction Philosophy
- Transições instantâneas para inputs (sem delays)
- Gráficos atualizam com fade suave (200ms)
- Cards deslizam para baixo ao expandir (não crescem no lugar)
- Hover em cards = elevação sutil (box-shadow)

### Animation
- Entrada de cards: opacity 0 → 1 com translateY(-10px) em 300ms ease-out
- Atualização de números: scale(1.05) → 1 em 200ms ease-out
- Gráficos: stroke-dasharray animation (desenho progressivo)
- Hover em botões: scale(0.98) em 150ms ease-out

### Typography System
- **Display**: Poppins 700 (títulos principais)
- **Body**: Inter 400/500 (conteúdo)
- **Data**: IBM Plex Mono 600 (números e valores)
- Hierarquia: 32px → 24px → 18px → 14px → 12px

---

## Abordagem 2: Wellness Orgânico Moderno
**Probabilidade: 0.07**

### Design Movement
Biofilia contemporânea + design de saúde holística (inspirado em apps como Calm, Apple Health)

### Core Principles
- Natureza como inspiração visual
- Movimento fluido e orgânico
- Wellness como jornada, não apenas números
- Humanidade e empatia em primeiro plano

### Color Philosophy
- Paleta terrosa com tons vivos: verde-menta, coral-suave, bege-quente
- Fundo em bege-creme (não branco puro - mais aconchegante)
- Verdes em gradientes para "crescimento"
- Corais para "energia" e "ação"
- Raciocínio: Transmite bem-estar, natureza, progresso positivo

### Layout Paradigm
- Fluxo vertical orgânico (não grid rígido)
- Seções com formas arredondadas (border-radius 24px+)
- Ilustrações orgânicas entre seções
- Cardápio em cards tipo "receita" com imagens
- Gráficos com preenchimento gradiente suave

### Signature Elements
1. **Formas blob** - fundos com SVG blobs em cores complementares
2. **Ilustrações minimalistas** - ícones com traços suaves (não filled)
3. **Gradientes diagonais** - transições de cor fluidas entre seções

### Interaction Philosophy
- Tudo se move com suavidade (easing ease-in-out)
- Cliques revelam conteúdo com "crescimento" visual
- Gráficos "crescem" como plantas (animação de baixo para cima)
- Feedback tátil em botões (pulse sutil)

### Animation
- Entrada de seções: opacity 0 + blur(10px) → 1 + blur(0) em 500ms ease-out
- Gráficos: animação de preenchimento de baixo para cima (2s ease-out)
- Botões: pulse suave em hover (scale 1 → 1.02 → 1 em loop)
- Cards de cardápio: flip 3D ao hover

### Typography System
- **Display**: Playfair Display 700 (títulos - elegância)
- **Body**: Nunito 400/500 (amigável e legível)
- **Accent**: Quicksand 600 (labels e destaques)
- Hierarquia: 40px → 28px → 20px → 16px → 14px

---

## Abordagem 3: Fitness Tech Futurista
**Probabilidade: 0.06**

### Design Movement
Cyberpunk fitness + design de dashboard de performance (inspirado em Strava, Whoop)

### Core Principles
- Dados como poder e controle
- Estética tech-forward e ousada
- Performance como narrativa visual
- Gamificação sutil

### Color Philosophy
- Paleta neon: roxo-elétrico, ciano-brilhante, magenta
- Fundo escuro (dark mode por padrão) - cinza-escuro 900
- Acentos em gradientes neon (roxo → ciano)
- Raciocínio: Transmite energia, modernidade, controle técnico

### Layout Paradigm
- Grid hexagonal/diagonal (não retangular)
- Cards com borda neon (glow effect)
- Dados em "painéis" tipo cockpit
- Gráficos com estilo "holográfico"
- Cardápio em lista com indicadores de performance

### Signature Elements
1. **Borders com glow** - efeito neon em cards (box-shadow colorido)
2. **Ícones geométricos** - formas angulares e precisas
3. **Linhas de conexão** - SVG paths conectando elementos

### Interaction Philosophy
- Cliques têm feedback imediato (pulse neon)
- Hover revela dados adicionais (overlay com backdrop blur)
- Gráficos "scanneiam" dados em tempo real
- Transições rápidas (150ms) e decisivas

### Animation
- Entrada de cards: scale(0.8) + opacity 0 → 1 em 250ms ease-out
- Gráficos: linha de scan horizontal (animação contínua)
- Botões: glow intensifica em hover (box-shadow animation)
- Números: contador digital (animação de incremento)

### Typography System
- **Display**: Orbitron 700 (títulos futuristas)
- **Body**: Space Mono 400 (monoespacial, tech)
- **Data**: JetBrains Mono 600 (números - código)
- Hierarquia: 36px → 26px → 18px → 14px → 12px

---

## Decisão Final

**Escolhida: Abordagem 2 - Wellness Orgânico Moderno**

Razão: Combina profissionalismo com acessibilidade, transmite bem-estar (alinhado com o objetivo de emagrecimento saudável) e oferece oportunidades visuais únicas com blobs, gradientes e ilustrações. Diferencia-se de calculadoras genéricas e cria conexão emocional com o usuário.
