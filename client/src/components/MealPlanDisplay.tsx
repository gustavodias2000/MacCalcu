import { Card } from '@/components/ui/card';
import { Coffee, Sun, Moon, Apple, Utensils } from 'lucide-react';

/**
 * MEAL PLAN DISPLAY COMPONENT
 * Design: Wellness Organic Modern
 * Gera e exibe cardápio automático baseado nos macronutrientes
 */

interface MealPlanProps {
  mealPlan: {
    calorias: number;
    proteina: number;
    carboidratos: number;
    gordura: number;
    fibras: number;
  };
}

interface Meal {
  name: string;
  icon: React.ReactNode;
  time: string;
  items: string[];
  calorias: number;
  proteina: number;
  carboidratos: number;
  gordura: number;
}

export default function MealPlanDisplay({ mealPlan }: MealPlanProps) {
  // Distribuição de calorias por refeição
  const caloriasPorRefeicao = {
    breakfast: Math.round(mealPlan.calorias * 0.25),
    snack1: Math.round(mealPlan.calorias * 0.1),
    lunch: Math.round(mealPlan.calorias * 0.35),
    snack2: Math.round(mealPlan.calorias * 0.1),
    dinner: Math.round(mealPlan.calorias * 0.15),
    supper: Math.round(mealPlan.calorias * 0.05),
  };

  const meals: Meal[] = [
    {
      name: 'Café da Manhã',
      icon: <Coffee className="w-6 h-6" />,
      time: '07:00',
      items: [
        '2 ovos mexidos',
        '2 fatias de pão integral',
        '1 banana',
        '1 xícara de leite desnatado',
        '1 colher de mel',
      ],
      calorias: caloriasPorRefeicao.breakfast,
      proteina: Math.round(mealPlan.proteina * 0.2),
      carboidratos: Math.round(mealPlan.carboidratos * 0.25),
      gordura: Math.round(mealPlan.gordura * 0.2),
    },
    {
      name: 'Lanche da Manhã',
      icon: <Apple className="w-6 h-6" />,
      time: '10:00',
      items: [
        '1 maçã média',
        '1 punhado de amêndoas',
        '1 iogurte grego natural',
      ],
      calorias: caloriasPorRefeicao.snack1,
      proteina: Math.round(mealPlan.proteina * 0.1),
      carboidratos: Math.round(mealPlan.carboidratos * 0.1),
      gordura: Math.round(mealPlan.gordura * 0.1),
    },
    {
      name: 'Almoço',
      icon: <Sun className="w-6 h-6" />,
      time: '12:30',
      items: [
        '200g de frango grelhado',
        '1 xícara de arroz integral',
        '1 xícara de feijão',
        '1 batata-doce média',
        'Salada verde à vontade',
        '1 colher de azeite',
      ],
      calorias: caloriasPorRefeicao.lunch,
      proteina: Math.round(mealPlan.proteina * 0.35),
      carboidratos: Math.round(mealPlan.carboidratos * 0.35),
      gordura: Math.round(mealPlan.gordura * 0.35),
    },
    {
      name: 'Lanche da Tarde',
      icon: <Apple className="w-6 h-6" />,
      time: '15:30',
      items: [
        '1 barra de cereal integral',
        '1 laranja',
        '1 copo de suco natural',
      ],
      calorias: caloriasPorRefeicao.snack2,
      proteina: Math.round(mealPlan.proteina * 0.1),
      carboidratos: Math.round(mealPlan.carboidratos * 0.15),
      gordura: Math.round(mealPlan.gordura * 0.1),
    },
    {
      name: 'Jantar',
      icon: <Moon className="w-6 h-6" />,
      time: '19:00',
      items: [
        '180g de peixe grelhado (salmão ou tilápia)',
        '1 xícara de brócolis cozido',
        '1 batata média cozida',
        'Salada com tomate e pepino',
        '1 colher de azeite',
      ],
      calorias: caloriasPorRefeicao.dinner,
      proteina: Math.round(mealPlan.proteina * 0.25),
      carboidratos: Math.round(mealPlan.carboidratos * 0.1),
      gordura: Math.round(mealPlan.gordura * 0.2),
    },
    {
      name: 'Ceia',
      icon: <Utensils className="w-6 h-6" />,
      time: '21:00',
      items: [
        '1 copo de leite desnatado',
        '1 maçã pequena',
      ],
      calorias: caloriasPorRefeicao.supper,
      proteina: Math.round(mealPlan.proteina * 0.05),
      carboidratos: Math.round(mealPlan.carboidratos * 0.05),
      gordura: Math.round(mealPlan.gordura * 0.05),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Informações Gerais */}
      <Card className="wellness-card">
        <h2 className="text-2xl font-bold mb-4 text-foreground">Seu Cardápio Personalizado</h2>
        <p className="text-muted-foreground mb-6">
          Este cardápio foi gerado automaticamente com base nos seus macronutrientes calculados. Você pode adaptá-lo conforme suas preferências alimentares.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-secondary rounded-2xl text-center">
            <p className="text-xs font-semibold font-semibold text-muted-foreground uppercase">Total Diário</p>
            <p className="text-2xl font-bold text-foreground mt-2">{mealPlan.calorias} kcal</p>
          </div>
          <div className="p-4 bg-secondary rounded-2xl text-center">
            <p className="text-xs font-semibold font-semibold text-muted-foreground uppercase">Proteína</p>
            <p className="text-2xl font-bold text-foreground mt-2">{Math.round(mealPlan.proteina)}g</p>
          </div>
          <div className="p-4 bg-secondary rounded-2xl text-center">
            <p className="text-xs font-semibold font-semibold text-muted-foreground uppercase">Carbs</p>
            <p className="text-2xl font-bold text-foreground mt-2">{Math.round(mealPlan.carboidratos)}g</p>
          </div>
          <div className="p-4 bg-secondary rounded-2xl text-center">
            <p className="text-xs font-semibold font-semibold text-muted-foreground uppercase">Gordura</p>
            <p className="text-2xl font-bold text-foreground mt-2">{Math.round(mealPlan.gordura)}g</p>
          </div>
        </div>
      </Card>

      {/* Refeições */}
      <div className="space-y-4">
        {meals.map((meal, index) => (
          <Card key={index} className="wellness-card overflow-hidden">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-br from-primary to-orange-500 text-white">
                {meal.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-foreground">{meal.name}</h3>
                  <span className="text-sm font-semibold font-semibold text-muted-foreground">
                    {meal.time}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {meal.calorias} kcal
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="mb-4 pl-16">
              <ul className="space-y-2">
                {meal.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Macros */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border pl-16">
              <div>
                <p className="text-xs font-semibold font-semibold text-muted-foreground uppercase">Proteína</p>
                <p className="text-sm font-bold text-foreground mt-1">{meal.proteina}g</p>
              </div>
              <div>
                <p className="text-xs font-semibold font-semibold text-muted-foreground uppercase">Carbs</p>
                <p className="text-sm font-bold text-foreground mt-1">{meal.carboidratos}g</p>
              </div>
              <div>
                <p className="text-xs font-semibold font-semibold text-muted-foreground uppercase">Gordura</p>
                <p className="text-sm font-bold text-foreground mt-1">{meal.gordura}g</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Dicas */}
      <Card className="wellness-card bg-gradient-to-br from-primary/10 to-orange-500/10 border border-primary/20">
        <h3 className="text-lg font-bold mb-3 text-foreground">💡 Dicas Importantes</h3>
        <ul className="space-y-2 text-sm text-foreground">
          <li>• Beba pelo menos 2 litros de água por dia</li>
          <li>• Adapte o cardápio conforme suas preferências e alergias</li>
          <li>• Consulte um nutricionista para orientação personalizada</li>
          <li>• Mantenha consistência e combine com exercícios físicos</li>
          <li>• Alimentos integrais são preferíveis aos refinados</li>
        </ul>
      </Card>
    </div>
  );
}
