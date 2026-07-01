import { describe, it, expect } from 'vitest';
import {
  calcularIMC,
  classificarIMC,
  calcularTMB,
  calculateMacros,
} from './macroCalculations';

describe('calcularIMC', () => {
  it('calcula o IMC corretamente', () => {
    // 70kg / (1.75m^2) = 22.857... -> 22.9
    expect(calcularIMC(70, 175)).toBeCloseTo(22.9, 1);
  });
});

describe('classificarIMC', () => {
  it('classifica magreza', () => {
    expect(classificarIMC(17)).toBe('Magreza');
  });
  it('classifica normal', () => {
    expect(classificarIMC(22)).toBe('Normal');
  });
  it('classifica sobrepeso', () => {
    expect(classificarIMC(27)).toBe('Sobrepeso');
  });
  it('classifica obesidade grau I', () => {
    expect(classificarIMC(32)).toBe('Obesidade Grau I');
  });
  it('classifica obesidade grau II', () => {
    expect(classificarIMC(37)).toBe('Obesidade Grau II');
  });
  it('classifica obesidade grau III', () => {
    expect(classificarIMC(41)).toBe('Obesidade Grau III');
  });
});

describe('calcularTMB (Mifflin-St Jeor)', () => {
  it('calcula TMB para homens', () => {
    // 10*80 + 6.25*180 - 5*30 + 5 = 800 + 1125 - 150 + 5 = 1780
    expect(calcularTMB(80, 180, 30, 'masculino')).toBe(1780);
  });

  it('calcula TMB para mulheres', () => {
    // 10*60 + 6.25*165 - 5*25 - 161 = 600 + 1031.25 - 125 - 161 = 1345.25
    expect(calcularTMB(60, 165, 25, 'feminino')).toBeCloseTo(1345.25, 2);
  });
});

describe('calculateMacros', () => {
  it('aplica déficit calórico quando o peso ideal é menor que o atual', () => {
    const result = calculateMacros({
      pesoAtual: 90,
      pesoIdeal: 80,
      altura: 175,
      idade: 35,
      sexo: 'masculino',
      nivelAtividade: 'moderado',
    });

    expect(result.calorias).toBeLessThan(result.manutencaoCalorica);
    expect(result.classificacaoIMC).toBeDefined();
    expect(result.carboidratos).toBeGreaterThanOrEqual(0);
  });

  it('aplica superávit calórico quando o peso ideal é maior que o atual', () => {
    const result = calculateMacros({
      pesoAtual: 60,
      pesoIdeal: 68,
      altura: 170,
      idade: 24,
      sexo: 'feminino',
      nivelAtividade: 'leve',
    });

    expect(result.calorias).toBeGreaterThan(result.manutencaoCalorica);
  });

  it('mantém calorias próximas da manutenção quando peso atual ~= peso ideal', () => {
    const result = calculateMacros({
      pesoAtual: 70,
      pesoIdeal: 70,
      altura: 172,
      idade: 28,
      sexo: 'masculino',
      nivelAtividade: 'moderado',
    });

    expect(result.calorias).toBe(result.manutencaoCalorica);
  });

  it('nunca sugere calorias abaixo do piso de segurança', () => {
    const result = calculateMacros({
      pesoAtual: 45,
      pesoIdeal: 40,
      altura: 150,
      idade: 60,
      sexo: 'feminino',
      nivelAtividade: 'sedentario',
    });

    expect(result.calorias).toBeGreaterThanOrEqual(1200);
  });

  it('nunca retorna carboidratos negativos', () => {
    const result = calculateMacros({
      pesoAtual: 50,
      pesoIdeal: 48,
      altura: 160,
      idade: 40,
      sexo: 'feminino',
      nivelAtividade: 'sedentario',
    });

    expect(result.carboidratos).toBeGreaterThanOrEqual(0);
  });
});
