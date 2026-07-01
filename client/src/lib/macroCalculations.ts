/**
 * MACRO CALCULATIONS
 * Lógica pura de cálculo de calorias, macronutrientes e IMC.
 * Extraída para um módulo isolado para poder ser testada (ver macroCalculations.test.ts)
 * e para manter o componente de página livre de regras de negócio.
 *
 * Referências:
 * - TMB (Taxa Metabólica Basal): fórmula de Mifflin-St Jeor (1990), considerada mais precisa
 *   que Harris-Benedict para a população em geral.
 * - Fatores de atividade: baseados nas diretrizes usuais de nutrição esportiva
 *   (sedentário a atleta/muito intenso).
 *
 * IMPORTANTE: estes cálculos são estimativas de referência para fins educativos.
 * Não substituem avaliação de nutricionista, médico ou profissional de educação física.
 */

export type Sexo = 'masculino' | 'feminino';

export type NivelAtividade =
  | 'sedentario'
  | 'leve'
  | 'moderado'
  | 'intenso'
  | 'muitointenso';

export const ACTIVITY_LABELS: Record<NivelAtividade, string> = {
  sedentario: 'Sedentário (pouco ou nenhum exercício)',
  leve: 'Leve (exercício leve 1-3x/semana)',
  moderado: 'Moderado (exercício moderado 3-5x/semana)',
  intenso: 'Intenso (exercício intenso 6-7x/semana)',
  muitointenso: 'Muito Intenso (atleta / exercício + trabalho físico)',
};

const ACTIVITY_FACTORS: Record<NivelAtividade, number> = {
  sedentario: 1.2,
  leve: 1.375,
  moderado: 1.55,
  intenso: 1.725,
  muitointenso: 1.9,
};

// Piso calórico de segurança para evitar sugestão de dietas perigosamente restritivas
const CALORIC_FLOOR: Record<Sexo, number> = {
  masculino: 1500,
  feminino: 1200,
};

export interface MacroCalcInput {
  pesoAtual: number; // kg
  pesoIdeal: number; // kg
  altura: number; // cm
  idade: number; // anos
  sexo: Sexo;
  nivelAtividade: NivelAtividade;
}

export interface CalculationResults {
  calorias: number;
  proteina: number;
  gordura: number;
  carboidratos: number;
  fibras: number;
  imcAtual: number;
  classificacaoIMC: string;
  tmb: number;
  manutencaoCalorica: number;
}

export function classificarIMC(imc: number): string {
  if (imc < 18.5) return 'Magreza';
  if (imc < 25) return 'Normal';
  if (imc < 30) return 'Sobrepeso';
  if (imc < 35) return 'Obesidade Grau I';
  if (imc < 40) return 'Obesidade Grau II';
  return 'Obesidade Grau III';
}

export function calcularIMC(pesoAtual: number, alturaCm: number): number {
  const alturaMetros = alturaCm / 100;
  return Math.round((pesoAtual / (alturaMetros * alturaMetros)) * 10) / 10;
}

/**
 * Taxa Metabólica Basal pela fórmula de Mifflin-St Jeor.
 */
export function calcularTMB(
  pesoAtual: number,
  alturaCm: number,
  idade: number,
  sexo: Sexo
): number {
  const base = 10 * pesoAtual + 6.25 * alturaCm - 5 * idade;
  return sexo === 'masculino' ? base + 5 : base - 161;
}

export function calculateMacros(input: MacroCalcInput): CalculationResults {
  const { pesoAtual, pesoIdeal, altura, idade, sexo, nivelAtividade } = input;

  const tmb = calcularTMB(pesoAtual, altura, idade, sexo);
  const fatorAtividade = ACTIVITY_FACTORS[nivelAtividade] ?? ACTIVITY_FACTORS.moderado;
  const manutencaoCalorica = tmb * fatorAtividade;

  // Ajuste calórico conforme objetivo (perda, ganho ou manutenção de peso)
  const diferencaPeso = pesoIdeal - pesoAtual;
  let ajusteCalorico = 0;
  if (diferencaPeso < -0.5) {
    ajusteCalorico = -500; // déficit moderado, ritmo seguro de perda (~0.5kg/semana)
  } else if (diferencaPeso > 0.5) {
    ajusteCalorico = 300; // superávit leve para ganho de massa
  }

  let calorias = Math.round(manutencaoCalorica + ajusteCalorico);
  calorias = Math.max(calorias, CALORIC_FLOOR[sexo]);

  const proteina = Math.round(pesoIdeal * 1.8 * 10) / 10;
  const gordura = Math.round(pesoAtual * 0.7 * 10) / 10;
  const fibras = Math.round((calorias / 1000) * 14 * 10) / 10;

  const caloriasProteina = proteina * 4;
  const caloriasGordura = gordura * 9;
  const carboidratosBrutos = (calorias - caloriasProteina - caloriasGordura) / 4;
  // Nunca retorna carboidratos negativos (pode acontecer em casos extremos de peso muito baixo)
  const carboidratos = Math.max(Math.round(carboidratosBrutos * 10) / 10, 0);

  const imcAtual = calcularIMC(pesoAtual, altura);
  const classificacaoIMC = classificarIMC(imcAtual);

  return {
    calorias,
    proteina,
    gordura,
    carboidratos,
    fibras,
    imcAtual,
    classificacaoIMC,
    tmb: Math.round(tmb),
    manutencaoCalorica: Math.round(manutencaoCalorica),
  };
}
