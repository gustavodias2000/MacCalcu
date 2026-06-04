import { Card } from '@/components/ui/card';
import { Flame, Zap, Droplet, Wheat, Leaf, Activity } from 'lucide-react';

/**
 * RESULTS DISPLAY COMPONENT
 * Design: Wellness Organic Modern
 * Exibe os resultados dos cálculos em cards modernos
 */

interface CalculationResults {
  calorias: number;
  proteina: number;
  gordura: number;
  carboidratos: number;
  fibras: number;
  imcAtual: number;
  classificacaoIMC: string;
}

interface ResultsDisplayProps {
  results: CalculationResults;
}

const getIMCColor = (classificacao: string): string => {
  switch (classificacao) {
    case 'Magreza':
      return 'from-blue-400 to-blue-600';
    case 'Normal':
      return 'from-green-400 to-green-600';
    case 'Sobrepeso':
      return 'from-yellow-400 to-yellow-600';
    case 'Obesidade Grau I':
      return 'from-orange-400 to-orange-600';
    case 'Obesidade Grau II':
      return 'from-red-400 to-red-600';
    case 'Obesidade Grau III':
      return 'from-red-600 to-red-800';
    default:
      return 'from-gray-400 to-gray-600';
  }
};

export default function ResultsDisplay({ results }: ResultsDisplayProps) {
  const macroCards = [
    {
      label: 'Calorias Diárias',
      value: results.calorias,
      unit: 'kcal',
      icon: Flame,
      color: 'from-orange-400 to-red-500',
      description: 'Consumo diário recomendado',
    },
    {
      label: 'Proteína',
      value: results.proteina.toFixed(1),
      unit: 'g',
      icon: Zap,
      color: 'from-red-400 to-pink-500',
      description: 'Essencial para músculos',
    },
    {
      label: 'Gordura',
      value: results.gordura.toFixed(1),
      unit: 'g',
      icon: Droplet,
      color: 'from-yellow-400 to-orange-500',
      description: 'Gordura saudável',
    },
    {
      label: 'Carboidratos',
      value: results.carboidratos.toFixed(1),
      unit: 'g',
      icon: Wheat,
      color: 'from-amber-400 to-yellow-500',
      description: 'Energia para o dia',
    },
    {
      label: 'Fibras',
      value: results.fibras.toFixed(1),
      unit: 'g',
      color: 'from-green-400 to-emerald-500',
      icon: Leaf,
      description: 'Saúde digestiva',
    },
  ];

  return (
    <div className="space-y-8">
      {/* IMC Card - Destaque */}
      <Card className="wellness-card overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col justify-center">
            <h3 className="text-lg font-semibold font-semibold text-muted-foreground mb-2">
              Seu IMC Atual
            </h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-5xl font-bold text-foreground">
                {results.imcAtual}
              </span>
              <span className="text-lg text-muted-foreground">kg/m²</span>
            </div>
            <div className={`inline-block bg-gradient-to-r ${getIMCColor(results.classificacaoIMC)} text-white px-4 py-2 rounded-full font-semibold font-semibold w-fit`}>
              {results.classificacaoIMC}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <Activity className="w-32 h-32 text-primary opacity-20" />
          </div>
        </div>
      </Card>

      {/* Macronutrients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {macroCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card
              key={index}
              className="wellness-card relative overflow-hidden group"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />

              <div className="relative z-10 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold font-semibold text-muted-foreground uppercase tracking-wide">
                      {card.label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {card.description}
                    </p>
                  </div>
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color} text-white`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">
                    {card.value}
                  </span>
                  <span className="text-sm font-semibold font-semibold text-muted-foreground">
                    {card.unit}
                  </span>
                </div>

                {/* Progress bar (for visual interest) */}
                <div className="h-1 bg-secondary rounded-full overflow-hidden mt-4">
                  <div
                    className={`h-full bg-gradient-to-r ${card.color} rounded-full`}
                    style={{
                      width: `${Math.min(100, (parseFloat(card.value.toString()) / 100) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Distribuição de Macros Info */}
      <Card className="wellness-card">
        <h3 className="text-lg font-bold mb-4 text-foreground">Distribuição de Macronutrientes</h3>

        <div className="space-y-4">
          {/* Proteína */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold font-semibold text-sm">Proteína</span>
              <span className="text-sm font-bold text-foreground">
                {((results.proteina * 4) / results.calorias * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-400 to-pink-500 rounded-full"
                style={{
                  width: `${(results.proteina * 4) / results.calorias * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Carboidratos */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold font-semibold text-sm">Carboidratos</span>
              <span className="text-sm font-bold text-foreground">
                {((results.carboidratos * 4) / results.calorias * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"
                style={{
                  width: `${(results.carboidratos * 4) / results.calorias * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Gordura */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold font-semibold text-sm">Gordura</span>
              <span className="text-sm font-bold text-foreground">
                {((results.gordura * 9) / results.calorias * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                style={{
                  width: `${(results.gordura * 9) / results.calorias * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
