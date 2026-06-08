import { Card } from '@/components/ui/card';
import { useState } from 'react';
import { Coffee, Sun, Moon, Apple, Utensils, Share2, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import FoodSubstitutionModal from './FoodSubstitutionModal';

/**
 * MEAL PLAN DISPLAY COMPONENT
 * Design: Wellness Organic Modern
 * Gera e exibe cardápio automático baseado nos macronutrientes, quantidade de refeições e preferência dietética
 */

interface MealPlanProps {
  mealPlan: {
    calorias: number;
    proteina: number;
    carboidratos: number;
    gordura: number;
    fibras: number;
    refeicoesDiarias?: number;
    preferenciaDietetica?: string;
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

// Banco de dados de alimentos por preferência dietética
const mealDatabaseByDiet = {
  normal: {
    cafe: ['2 ovos mexidos', '2 fatias de pão integral', '1 banana', '1 xícara de leite desnatado', '1 colher de mel'],
    lanche1: ['1 maçã média', '1 punhado de amêndoas', '1 iogurte grego natural'],
    almoco: ['200g de frango grelhado', '1 xícara de arroz integral', '1 xícara de feijão', '1 batata-doce média', 'Salada verde à vontade', '1 colher de azeite'],
    lanche2: ['1 barra de cereal integral', '1 laranja', '1 copo de suco natural'],
    jantar: ['180g de peixe grelhado', '1 xícara de brócolis cozido', '1 batata média cozida', 'Salada com tomate e pepino', '1 colher de azeite'],
    ceia: ['1 copo de leite desnatado', '1 maçã pequena'],
  },
  vegetariano: {
    cafe: ['2 ovos mexidos', '2 fatias de pão integral', '1 banana', '1 xícara de leite desnatado', '1 colher de mel'],
    lanche1: ['1 maçã média', '1 punhado de amêndoas', '1 iogurte grego natural'],
    almoco: ['200g de tofu grelhado', '1 xícara de arroz integral', '1 xícara de feijão', '1 batata-doce média', 'Salada verde à vontade', '1 colher de azeite'],
    lanche2: ['1 barra de cereal integral', '1 laranja', '1 copo de suco natural'],
    jantar: ['180g de cogumelo grelhado com queijo', '1 xícara de brócolis cozido', '1 batata média cozida', 'Salada com tomate e pepino', '1 colher de azeite'],
    ceia: ['1 copo de leite desnatado', '1 maçã pequena'],
  },
  vegano: {
    cafe: ['2 colheres de manteiga de amendoim', '2 fatias de pão integral', '1 banana', '1 xícara de leite de amêndoa', '1 colher de mel'],
    lanche1: ['1 maçã média', '1 punhado de castanhas', '1 iogurte de soja natural'],
    almoco: ['200g de grão-de-bico cozido', '1 xícara de arroz integral', '1 xícara de lentilha', '1 batata-doce média', 'Salada verde à vontade', '1 colher de azeite'],
    lanche2: ['1 barra de cereal integral', '1 laranja', '1 copo de suco natural'],
    jantar: ['200g de tofu grelhado', '1 xícara de brócolis cozido', '1 batata média cozida', 'Salada com tomate e pepino', '1 colher de azeite'],
    ceia: ['1 copo de leite de aveia', '1 maçã pequena'],
  },
  semGluten: {
    cafe: ['2 ovos mexidos', '2 fatias de pão sem glúten', '1 banana', '1 xícara de leite desnatado', '1 colher de mel'],
    lanche1: ['1 maçã média', '1 punhado de amêndoas', '1 iogurte grego natural'],
    almoco: ['200g de frango grelhado', '1 xícara de arroz integral', '1 xícara de feijão', '1 batata-doce média', 'Salada verde à vontade', '1 colher de azeite'],
    lanche2: ['1 barra de cereal sem glúten', '1 laranja', '1 copo de suco natural'],
    jantar: ['180g de peixe grelhado', '1 xícara de brócolis cozido', '1 batata média cozida', 'Salada com tomate e pepino', '1 colher de azeite'],
    ceia: ['1 copo de leite desnatado', '1 maçã pequena'],
  },
  lowCarb: {
    cafe: ['3 ovos mexidos', '2 fatias de queijo', '1 abacate', '1 xícara de café com leite desnatado'],
    lanche1: ['1 maçã pequena', '1 punhado de amêndoas', '1 queijo meia cura'],
    almoco: ['250g de frango grelhado', '2 xícaras de brócolis cozido', '1 abacate', 'Salada verde com azeite'],
    lanche2: ['1 iogurte grego natural', '1 punhado de nozes', '1 maçã pequena'],
    jantar: ['200g de salmão grelhado', '2 xícaras de espinafre refogado', '1 abacate', 'Salada com tomate'],
    ceia: ['1 copo de leite desnatado', '1 queijo meia cura'],
  },
};

const generateMealsForQuantity = (quantity: number, mealPlan: MealPlanProps['mealPlan']): Meal[] => {
  const meals: Meal[] = [];
  const diet = (mealPlan.preferenciaDietetica || 'normal') as keyof typeof mealDatabaseByDiet;
  const mealDatabase = mealDatabaseByDiet[diet] || mealDatabaseByDiet.normal;

  const mealConfigs = {
    3: [
      { key: 'cafe', time: '07:00', icon: <Coffee className="w-6 h-6" />, name: 'Café da Manhã', percent: 0.3 },
      { key: 'almoco', time: '12:30', icon: <Sun className="w-6 h-6" />, name: 'Almoço', percent: 0.4 },
      { key: 'jantar', time: '19:00', icon: <Moon className="w-6 h-6" />, name: 'Jantar', percent: 0.3 },
    ],
    4: [
      { key: 'cafe', time: '07:00', icon: <Coffee className="w-6 h-6" />, name: 'Café da Manhã', percent: 0.25 },
      { key: 'almoco', time: '12:30', icon: <Sun className="w-6 h-6" />, name: 'Almoço', percent: 0.4 },
      { key: 'lanche2', time: '15:30', icon: <Apple className="w-6 h-6" />, name: 'Lanche da Tarde', percent: 0.1 },
      { key: 'jantar', time: '19:00', icon: <Moon className="w-6 h-6" />, name: 'Jantar', percent: 0.25 },
    ],
    5: [
      { key: 'cafe', time: '07:00', icon: <Coffee className="w-6 h-6" />, name: 'Café da Manhã', percent: 0.25 },
      { key: 'lanche1', time: '10:00', icon: <Apple className="w-6 h-6" />, name: 'Lanche da Manhã', percent: 0.1 },
      { key: 'almoco', time: '12:30', icon: <Sun className="w-6 h-6" />, name: 'Almoço', percent: 0.35 },
      { key: 'lanche2', time: '15:30', icon: <Apple className="w-6 h-6" />, name: 'Lanche da Tarde', percent: 0.1 },
      { key: 'jantar', time: '19:00', icon: <Moon className="w-6 h-6" />, name: 'Jantar', percent: 0.15 },
    ],
    6: [
      { key: 'cafe', time: '07:00', icon: <Coffee className="w-6 h-6" />, name: 'Café da Manhã', percent: 0.25 },
      { key: 'lanche1', time: '10:00', icon: <Apple className="w-6 h-6" />, name: 'Lanche da Manhã', percent: 0.1 },
      { key: 'almoco', time: '12:30', icon: <Sun className="w-6 h-6" />, name: 'Almoço', percent: 0.35 },
      { key: 'lanche2', time: '15:30', icon: <Apple className="w-6 h-6" />, name: 'Lanche da Tarde', percent: 0.1 },
      { key: 'jantar', time: '19:00', icon: <Moon className="w-6 h-6" />, name: 'Jantar', percent: 0.15 },
      { key: 'ceia', time: '21:00', icon: <Utensils className="w-6 h-6" />, name: 'Ceia', percent: 0.05 },
    ],
  };

  const configs = mealConfigs[quantity as keyof typeof mealConfigs] || mealConfigs[5];

  configs.forEach((config) => {
    const items = mealDatabase[config.key as keyof typeof mealDatabase] || [];
    meals.push({
      name: config.name,
      icon: config.icon,
      time: config.time,
      items: items as string[],
      calorias: Math.round(mealPlan.calorias * config.percent),
      proteina: Math.round(mealPlan.proteina * config.percent),
      carboidratos: Math.round(mealPlan.carboidratos * config.percent),
      gordura: Math.round(mealPlan.gordura * config.percent),
    });
  });

  return meals;
};

export default function MealPlanDisplay({ mealPlan }: MealPlanProps) {
  const refeicoesDiarias = mealPlan.refeicoesDiarias || 6;
  const preferenciaDietetica = mealPlan.preferenciaDietetica || 'normal';
  const [meals, setMeals] = useState<Meal[]>(generateMealsForQuantity(refeicoesDiarias, mealPlan));
  const [substitutionModalOpen, setSubstitutionModalOpen] = useState(false);
  const [selectedFood, setSelectedFood] = useState<{ alimento: string; categoria: string } | null>(null);

  const getDietLabel = () => {
    const labels: Record<string, string> = {
      normal: 'Normal',
      vegetariano: 'Vegetariano',
      vegano: 'Vegano',
      semGluten: 'Sem Glúten',
      lowCarb: 'Low-Carb',
    };
    return labels[preferenciaDietetica] || 'Normal';
  };

  const shareToWhatsApp = () => {
    const message = `🥗 *Meu Plano Nutricional Personalizado*\n\n📊 *Macronutrientes Diários:*\n• Calorias: ${mealPlan.calorias} kcal\n• Proteína: ${Math.round(mealPlan.proteina)}g\n• Carboidratos: ${Math.round(mealPlan.carboidratos)}g\n• Gordura: ${Math.round(mealPlan.gordura)}g\n• Fibras: ${Math.round(mealPlan.fibras)}g\n\n🍽️ *Configuração:*\n• Refeições: ${refeicoesDiarias}\n• Preferência: ${getDietLabel()}\n\nGerado com MacroCalc 💪`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
    toast.success('Compartilhado no WhatsApp!');
  };

  const shareToInstagram = () => {
    const message = `🥗 Meu Plano Nutricional Personalizado\n\n📊 Macronutrientes Diários:\n• Calorias: ${mealPlan.calorias} kcal\n• Proteína: ${Math.round(mealPlan.proteina)}g\n• Carboidratos: ${Math.round(mealPlan.carboidratos)}g\n• Gordura: ${Math.round(mealPlan.gordura)}g\n\n🍽️ Configuração:\n• Refeições: ${refeicoesDiarias}\n• Preferência: ${getDietLabel()}\n\n#MacroCalc #Nutrição #SaúdeEmPrimeiro`;
    const encoded = encodeURIComponent(message);
    window.open(`https://www.instagram.com/`, '_blank');
    toast.info('Copie o texto e compartilhe na sua bio do Instagram!');
  };

  const copyToClipboard = () => {
    const text = `Meu Plano Nutricional Personalizado\n\nMacronutrientes Diários:\nCalorias: ${mealPlan.calorias} kcal\nProteína: ${Math.round(mealPlan.proteina)}g\nCarboidratos: ${Math.round(mealPlan.carboidratos)}g\nGordura: ${Math.round(mealPlan.gordura)}g\nFibras: ${Math.round(mealPlan.fibras)}g\n\nConfiguração:\nRefeições: ${refeicoesDiarias}\nPreferência: ${getDietLabel()}`;
    navigator.clipboard.writeText(text);
    toast.success('Copiado para a área de transferência!');
  };

  const handleSubstituteFood = (novoAlimento: string, categoria: string) => {
    if (selectedFood) {
      const updatedMeals = meals.map((meal) => ({
        ...meal,
        items: meal.items.map((item) =>
          item.includes(selectedFood.alimento) ? item.replace(selectedFood.alimento, novoAlimento) : item
        ),
      }));
      setMeals(updatedMeals);
      toast.success(`${selectedFood.alimento} substituído por ${novoAlimento}!`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Informações Gerais */}
      <Card className="wellness-card">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Seu Cardápio Personalizado</h2>
            <p className="text-sm text-muted-foreground mt-2">
              {refeicoesDiarias} refeições • {getDietLabel()}
            </p>
          </div>
        </div>

        <p className="text-muted-foreground mb-6">
          Este cardápio foi gerado automaticamente com base nos seus macronutrientes calculados, na quantidade de {refeicoesDiarias} refeições diárias e na preferência {getDietLabel()}. Você pode adaptá-lo conforme suas preferências alimentares.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-secondary rounded-2xl text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Total Diário</p>
            <p className="text-2xl font-bold text-foreground mt-2">{mealPlan.calorias} kcal</p>
          </div>
          <div className="p-4 bg-secondary rounded-2xl text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Proteína</p>
            <p className="text-2xl font-bold text-foreground mt-2">{Math.round(mealPlan.proteina)}g</p>
          </div>
          <div className="p-4 bg-secondary rounded-2xl text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Carbs</p>
            <p className="text-2xl font-bold text-foreground mt-2">{Math.round(mealPlan.carboidratos)}g</p>
          </div>
          <div className="p-4 bg-secondary rounded-2xl text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Gordura</p>
            <p className="text-2xl font-bold text-foreground mt-2">{Math.round(mealPlan.gordura)}g</p>
          </div>
        </div>

        {/* Botões de Compartilhamento */}
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={shareToWhatsApp}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white"
          >
            <Share2 className="w-4 h-4" />
            WhatsApp
          </Button>
          <Button
            onClick={shareToInstagram}
            className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white"
          >
            <Share2 className="w-4 h-4" />
            Instagram
          </Button>
          <Button
            onClick={copyToClipboard}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            Copiar
          </Button>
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
                  <span className="text-sm font-semibold text-muted-foreground">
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
                  <li key={itemIndex} className="flex items-center justify-between gap-2 text-sm text-foreground group">
                    <span className="flex items-center gap-2 flex-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </span>
                    <Button
                      onClick={() => {
                        setSelectedFood({ alimento: item, categoria: 'proteinas' });
                        setSubstitutionModalOpen(true);
                      }}
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Edit2 className="w-3 h-3" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Macros */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border pl-16">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Proteína</p>
                <p className="text-sm font-bold text-foreground mt-1">{meal.proteina}g</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Carbs</p>
                <p className="text-sm font-bold text-foreground mt-1">{meal.carboidratos}g</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Gordura</p>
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
          <li>• Passe o mouse sobre os alimentos para substituir por equivalentes nutricionais</li>
        </ul>
      </Card>

      {/* Food Substitution Modal */}
      {selectedFood && (
        <FoodSubstitutionModal
          isOpen={substitutionModalOpen}
          onClose={() => setSubstitutionModalOpen(false)}
          alimentoAtual={selectedFood.alimento}
          categoria={selectedFood.categoria}
          onSubstitute={handleSubstituteFood}
        />
      )}
    </div>
  );
}
