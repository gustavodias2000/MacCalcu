import { Card } from '@/components/ui/card';
import { Flame, Zap, Droplet, Wheat, Leaf, Activity } from 'lucide-react';

/**
 * RESULTS DISPLAY COMPONENT
 * Design: Wellness Organic Modern
 * Exibe os resultados dos cálculos em cards modernos
 * IMC com todos os graus compactos mostrando pesos correspondentes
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
  pesoAtual?: number;
  altura?: number;
}

interface IMCGrau {
  nome: string;
  min: number;
  max: number;
  cor: string;
  emoji: string;
}

const imcGraus: IMCGrau[] = [
  { nome: 'Magreza', min: 0, max: 18.4, cor: 'from-blue-400 to-blue-600', emoji: '📉' },
  { nome: 'Normal', min: 18.5, max: 24.9, cor: 'from-green-400 to-green-600', emoji: '✅' },
  { nome: 'Sobrepeso', min: 25, max: 29.9, cor: 'from-yellow-400 to-yellow-600', emoji: '⚠️' },
  { nome: 'Obesidade I', min: 30, max: 34.9, cor: 'from-orange-400 to-orange-600', emoji: '🔴' },
  { nome: 'Obesidade II', min: 35, max: 39.9, cor: 'from-red-400 to-red-600', emoji: '🔴' },
  { nome: 'Obesidade III', min: 40, max: 999, cor: 'from-red-600 to-red-800', emoji: '🔴' },
];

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

// Calcular peso para um IMC específico
const calcularPesoParaIMC = (imc: number, altura: number): number => {
  if (!altura) return 0;
  const alturaMetros = altura / 100;
  return Math.round(imc * alturaMetros * alturaMetros * 10) / 10;
};

export default function ResultsDisplay({ results, pesoAtual = 0, altura = 0 }: ResultsDisplayProps) {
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
      icon: Leaf,
      color: 'from-green-400 to-emerald-500',
      description: 'Saúde digestiva',
    },
  ];

  // Encontrar o grau atual
  const grauAtual = imcGraus.find(
    (grau) => results.imcAtual >= grau.min && results.imcAtual <= grau.max
  );

  return (
    <div className="space-y-8">
      {/* IMC Card - Destaque com todos os graus */}
      <Card className="wellness-card overflow-hidden">
        <div className="space-y-6">
          {/* IMC Atual - Destaque Principal */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-border">
            <div className="flex flex-col justify-center">
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                Seu IMC Atual
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold text-foreground">
                  {results.imcAtual}
                </span>
                <span className="text-lg text-muted-foreground">kg/m²</span>
              </div>
              <div className={`inline-block bg-gradient-to-r ${getIMCColor(results.classificacaoIMC)} text-white px-4 py-2 rounded-full font-semibold w-fit`}>
                {grauAtual?.emoji} {results.classificacaoIMC}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <Activity className="w-32 h-32 text-primary opacity-20" />
            </div>
          </div>

          {/* Todos os Graus - Compacto */}
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">
              Escala de IMC
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {imcGraus.map((grau, idx) => {
                const pesoMin = calcularPesoParaIMC(grau.min, altura);
                const pesoMax = calcularPesoParaIMC(grau.max, altura);
                const isAtual = grauAtual?.nome === grau.nome;

                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      isAtual
                        ? `border-primary bg-gradient-to-br ${grau.cor} bg-opacity-20`
                        : 'border-border bg-secondary hover:border-primary/50'
                    }`}
                  >
                    {/* Destaque para o grau atual */}
                    {isAtual && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ✓
                      </div>
                    )}

                    {/* Nome do Grau */}
                    <p className={`text-xs font-bold mb-2 ${isAtual ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {grau.emoji} {grau.nome}
                    </p>

                    {/* Faixa de IMC */}
                    <p className={`text-xs mb-2 ${isAtual ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}>
                      {grau.min.toFixed(1)} - {grau.max.toFixed(1)}
                    </p>

                    {/* Peso Correspondente */}
                    {altura > 0 && (
                      <div className={`text-xs p-2 rounded bg-background ${isAtual ? 'border border-primary/50' : ''}`}>
                        <p className="text-muted-foreground mb-1">Peso neste grau:</p>
                        <p className={`font-bold ${isAtual ? 'text-primary' : 'text-foreground'}`}>
                          {pesoMin.toFixed(1)} - {pesoMax.toFixed(1)} kg
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Informação Adicional */}
          {pesoAtual > 0 && (
            <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-xs text-foreground">
                <span className="font-semibold">Seu peso atual:</span> {pesoAtual.toFixed(1)} kg
              </p>
            </div>
          )}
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
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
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
                  <span className="text-sm font-semibold text-muted-foreground">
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
    </div>
  );
}
