import { useState, useEffect } from 'react';

/**
 * CALCULATION HISTORY HOOK
 * Gerencia histórico de cálculos com localStorage
 * Armazena até 10 últimos cálculos com data/hora
 */

export interface HistoryItem {
  id: string;
  data: string; // ISO string
  pesoAtual: number;
  pesoIdeal: number;
  altura: number;
  idade: number;
  sexo: string;
  imc: number;
  classificacaoIMC: string;
  calorias: number;
  proteina: number;
  gordura: number;
  carboidratos: number;
  fibras: number;
  preferenciaDietetica: string;
  estiloAlimentar: string;
}

const STORAGE_KEY = 'macronutrientes_history';
const MAX_HISTORY = 10;

export function useCalculationHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar histórico do localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setHistory(Array.isArray(parsed) ? parsed : []);
      }
    } catch (error) {
      console.error('Erro ao carregar histórico:', error);
    }
    setIsLoaded(true);
  }, []);

  // Adicionar novo cálculo ao histórico
  const addToHistory = (item: Omit<HistoryItem, 'id' | 'data'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: `calc_${Date.now()}`,
      data: new Date().toISOString(),
    };

    const updated = [newItem, ...history].slice(0, MAX_HISTORY);
    setHistory(updated);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Erro ao salvar histórico:', error);
    }

    return newItem;
  };

  // Remover item do histórico
  const removeFromHistory = (id: string) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Erro ao remover do histórico:', error);
    }
  };

  // Limpar todo o histórico
  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Erro ao limpar histórico:', error);
    }
  };

  // Calcular progresso entre dois cálculos
  const calculateProgress = (current: HistoryItem, previous: HistoryItem) => {
    const pesoDifference = previous.pesoAtual - current.pesoAtual;
    const imcDifference = previous.imc - current.imc;
    const diasDecorridos = Math.floor(
      (new Date(current.data).getTime() - new Date(previous.data).getTime()) / (1000 * 60 * 60 * 24)
    );

    return {
      pesoDifference,
      imcDifference,
      diasDecorridos,
      pesoPerSemana: diasDecorridos > 0 ? (pesoDifference / diasDecorridos) * 7 : 0,
    };
  };

  return {
    history,
    isLoaded,
    addToHistory,
    removeFromHistory,
    clearHistory,
    calculateProgress,
  };
}
