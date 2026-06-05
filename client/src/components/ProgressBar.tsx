import { Card } from '@/components/ui/card';
import { TrendingDown, Target } from 'lucide-react';

/**
 * PROGRESS BAR COMPONENT
 * Design: Wellness Organic Modern
 * Exibe barra de progresso visual para meta de peso
 */

interface ProgressBarProps {
  pesoAtual: number;
  pesoIdeal: number;
}

export default function ProgressBar({ pesoAtual, pesoIdeal }: ProgressBarProps) {
  // Validar dados
  if (pesoAtual <= 0 || pesoIdeal <= 0 || pesoIdeal >= pesoAtual) {
    return null;
  }

  // Calcular progresso
  const pesoTotal = pesoAtual - pesoIdeal;
  const pesoAPerder = pesoAtual - pesoIdeal;
  const progressoPercentual = ((pesoTotal - pesoAPerder) / pesoTotal) * 100;
  const progressoAtual = Math.max(0, Math.min(100, progressoPercentual));

  return (
    <Card className="wellness-card overflow-hidden">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Seu Progresso
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Caminho até sua meta de peso
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-primary">{progressoAtual.toFixed(0)}%</p>
          <p className="text-xs text-muted-foreground">Concluído</p>
        </div>
      </div>

      {/* Barra de Progresso */}
      <div className="mb-6">
        <div className="relative h-8 bg-secondary rounded-full overflow-hidden border-2 border-border">
          {/* Preenchimento */}
          <div
            className="h-full bg-gradient-to-r from-primary to-orange-500 rounded-full transition-all duration-500 ease-out flex items-center justify-end pr-2"
            style={{ width: `${progressoAtual}%` }}
          >
            {progressoAtual > 15 && (
              <span className="text-xs font-bold text-white">
                {progressoAtual.toFixed(0)}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Informações de Peso */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Peso Atual */}
        <div className="p-4 bg-secondary rounded-2xl text-center">
          <p className="text-xs font-semibold text-muted-foreground uppercase">Peso Atual</p>
          <p className="text-2xl font-bold text-foreground mt-2">{pesoAtual} kg</p>
          <p className="text-xs text-muted-foreground mt-1">Ponto de partida</p>
        </div>

        {/* Peso a Perder */}
        <div className="p-4 bg-gradient-to-br from-primary/20 to-orange-500/20 rounded-2xl text-center border border-primary/30">
          <p className="text-xs font-semibold text-primary uppercase">A Perder</p>
          <p className="text-2xl font-bold text-primary mt-2">{pesoAPerder} kg</p>
          <p className="text-xs text-muted-foreground mt-1">Meta de emagrecimento</p>
        </div>

        {/* Peso Ideal */}
        <div className="p-4 bg-secondary rounded-2xl text-center">
          <p className="text-xs font-semibold text-muted-foreground uppercase">Meta</p>
          <p className="text-2xl font-bold text-foreground mt-2">{pesoIdeal} kg</p>
          <p className="text-xs text-muted-foreground mt-1">Objetivo final</p>
        </div>
      </div>

      {/* Setas e Caminho */}
      <div className="flex items-center justify-between p-4 bg-secondary rounded-2xl">
        <div className="text-center flex-1">
          <p className="text-sm font-semibold text-foreground">{pesoAtual} kg</p>
          <p className="text-xs text-muted-foreground">Agora</p>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 text-primary">
            <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
            <TrendingDown className="w-5 h-5" />
            <div className="w-8 h-0.5 bg-gradient-to-l from-primary to-transparent" />
          </div>
        </div>

        <div className="text-center flex-1">
          <p className="text-sm font-semibold text-foreground">{pesoIdeal} kg</p>
          <p className="text-xs text-muted-foreground">Meta</p>
        </div>
      </div>

      {/* Motivação */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-orange-500/10 rounded-2xl border border-primary/20">
        <p className="text-sm font-semibold text-foreground mb-2">💪 Você está no caminho certo!</p>
        <p className="text-xs text-muted-foreground">
          Mantenha a consistência com sua alimentação e exercícios. Cada quilograma perdido é um passo em direção à sua saúde melhor.
        </p>
      </div>
    </Card>
  );
}
