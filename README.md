# MacCalc 🥗

Calculadora de emagrecimento e macronutrientes: informe seus dados pessoais e receba
calorias, macros, classificação de IMC e um cardápio automático adaptado às suas
preferências alimentares.

> **Aviso:** os valores calculados são estimativas de referência com finalidade
> educativa e **não substituem** a avaliação de um médico, nutricionista ou
> educador físico.

## Funcionalidades

- Cálculo de Taxa Metabólica Basal (TMB) pela fórmula de **Mifflin-St Jeor**,
  ajustada por nível de atividade física e objetivo (perda, manutenção ou ganho de peso)
- Distribuição de macronutrientes (proteína, gordura, carboidratos, fibras)
- Classificação de IMC
- Geração automática de cardápio, adaptável por preferência dietética
  (vegetariano, vegano, sem glúten, low-carb) e estilo alimentar
- Histórico dos últimos 10 cálculos (salvo localmente no navegador)
- Simulador de progresso e recomendações de exercício
- Exportação para PDF e impressão
- Tema claro/escuro

## Stack

- React 19 + TypeScript
- Tailwind CSS 4 + shadcn/ui
- Vite 7
- Wouter (roteamento client-side)
- Vitest (testes)

Frontend estático — `server/` e `shared/` são apenas placeholders de compatibilidade
mantidos pelo template original; não há backend/API neste projeto.

## Estrutura

```
client/
  src/
    pages/Home.tsx        ← página principal (formulário, abas de resultado/cardápio/histórico)
    components/           ← componentes de UI (resultados, gráficos, cardápio, etc.)
    lib/
      macroCalculations.ts ← lógica pura de cálculo de TMB/calorias/macros/IMC (testada)
      mealPlanTypes.ts      ← tipos do plano de refeições
    hooks/                 ← histórico de cálculos, export de PDF, etc.
    contexts/ThemeContext.tsx
```

## Como rodar

```bash
pnpm install
pnpm dev        # ambiente de desenvolvimento
pnpm build      # build de produção
pnpm check      # checagem de tipos (tsc --noEmit)
pnpm test       # testes unitários (vitest)
```

## Fórmulas utilizadas

- **TMB (Mifflin-St Jeor):**
  - Homens: `10×peso(kg) + 6.25×altura(cm) − 5×idade + 5`
  - Mulheres: `10×peso(kg) + 6.25×altura(cm) − 5×idade − 161`
- **Gasto calórico total:** TMB × fator de atividade (1.2 a 1.9, conforme nível informado)
- **Ajuste por objetivo:** déficit de ~500 kcal (perda de peso) ou superávit de ~300 kcal
  (ganho de peso), com piso de segurança de 1200 kcal (mulheres) / 1500 kcal (homens)
  para nunca sugerir dietas perigosamente restritivas
- **Proteína:** 1.8 g por kg de peso ideal
- **Gordura:** 0.7 g por kg de peso atual
- **Carboidratos:** calorias restantes após proteína e gordura, convertidas em gramas
- **Fibras:** 14 g por 1000 kcal

Toda essa lógica está isolada em `client/src/lib/macroCalculations.ts` e coberta por
testes em `macroCalculations.test.ts`.

## Notas de desenvolvimento

As diretrizes originais de design/animação/geração de UI usadas pelo agente que
gerou o template do projeto foram movidas para `AGENT_TEMPLATE_NOTES.md`.
