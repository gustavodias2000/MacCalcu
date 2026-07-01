/**
 * Tipo do plano de refeições gerado a partir do resultado de calculateMacros.
 * Compartilhado entre Home.tsx, MealPlanGenerator e MealPlanDisplay
 * para evitar o uso de `any` no estado da aplicação.
 */
export interface MealPlanData {
  calorias: number;
  proteina: number;
  carboidratos: number;
  gordura: number;
  fibras: number;
  refeicoesDiarias: number;
  estiloAlimentar: string;
  preferenciaDietetica: string;
}
