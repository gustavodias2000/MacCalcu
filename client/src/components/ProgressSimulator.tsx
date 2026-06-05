import { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Calendar, Zap, Trophy, Target } from 'lucide-react';

/**
 * PROGRESS SIMULATOR COMPONENT
 * Design: Wellness Organic Modern
 * Simula tempo para atingir meta com diferentes déficits calóricos e mostra marcos de progresso
 */

interface ProgressSimulatorProps {
  pesoAtual: number;
  pesoIdeal: number;
  calorias: number;
}

interface Milestone {
  peso: number;
  kg_perdidos: number;
  percentual: number;
  dias: number;
  semanas: number;
  meses: number;
}

export default function ProgressSimulator({ pesoAtual, pesoIdeal, calorias }: ProgressSimulatorProps) {
  // Validar dados
  if (pesoAtual <= 0 || pesoIdeal <= 0 || pesoIdeal >= pesoAtual || calorias <= 0) {
    return null;
  }

  const pesoAPerder = pesoAtual - pesoIdeal;

  // Déficit calórico em kcal por dia (padrão é 500 kcal = 0.5 kg por semana)
  const [deficitDiario, setDeficitDiario] = useState(500);

  // Calcular tempo para atingir meta
  // 1 kg de gordura = 7700 kcal
  const diasParaMeta = (pesoAPerder * 7700) / deficitDiario;
  const semanasParaMeta = diasParaMeta / 7;
  const mesesParaMeta = diasParaMeta / 30;

  // Gerar marcos de progresso (a cada 5kg ou menos se for menos de 5kg total)
  const marcos: Milestone[] = useMemo(() => {
    const marcosArray: Milestone[] = [];
    const intervalo = pesoAPerder >= 5 ? 5 : pesoAPerder / 4;

    for (let i = intervalo; i <= pesoAPerder; i += intervalo) {
      const diasMilestone = (i * 7700) / deficitDiario;
      marcosArray.push({
        peso: pesoAtual - i,
        kg_perdidos: i,
        percentual: (i / pesoAPerder) * 100,
        dias: Math.round(diasMilestone),
        semanas: Math.round(diasMilestone / 7),
        meses: Math.round(diasMilestone / 30),
      });
    }

    return marcosArray;
  }, [pesoAtual, pesoIdeal, pesoAPerder, deficitDiario]);

  const getMotivationalMessage = () => {
    if (mesesParaMeta < 1) {
      return '🚀 Você está muito perto! Foco total!';
    } else if (mesesParaMeta < 3) {
      return '💪 Menos de 3 meses! Você consegue!';
    } else if (mesesParaMeta < 6) {
      return '🎯 Meia volta! Mantenha a consistência!';
    } else if (mesesParaMeta < 12) {
      return '📈 É uma maratona, não uma corrida. Você vai conseguir!';
    } else {
      return '🌟 Jornada longa, mas cada dia conta!';
    }
  };

  const getDeficitLabel = () => {
    const kgPorSemana = (deficitDiario * 7) / 7700;
    return `${deficitDiario} kcal/dia (~${kgPorSemana.toFixed(1)}kg/semana)`;
  };

  return (
    <div className="space-y-6">
      {/* Simulador de Déficit Calórico */}
      <Card className="wellness-card">
        <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          Simulador de Progresso
        </h3>

        {/* Slider de Déficit */}
        <div className="space-y-4 mb-8">
          <div>
            <Label className="font-semibold text-sm mb-3 block">
              Déficit Calórico Diário: <span className="text-primary">{getDeficitLabel()}</span>
            </Label>
            <Slider
              value={[deficitDiario]}
              onValueChange={(value) => setDeficitDiario(value[0])}
              min={200}
              max={1000}
              step={50}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>200 kcal</span>
              <span>500 kcal (recomendado)</span>
              <span>1000 kcal</span>
            </div>
          </div>

          <div className="p-4 bg-secondary rounded-2xl">
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Seu Déficit Calórico</p>
            <p className="text-2xl font-bold text-primary">{deficitDiario} kcal/dia</p>
            <p className="text-sm text-muted-foreground mt-2">
              Calorias a reduzir por dia da sua ingestão normal
            </p>
          </div>
        </div>

        {/* Tempo Estimado */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-gradient-to-br from-primary/20 to-orange-500/20 rounded-2xl text-center border border-primary/30">
            <p className="text-xs font-semibold text-primary uppercase">Dias</p>
            <p className="text-2xl font-bold text-primary mt-2">{Math.round(diasParaMeta)}</p>
            <p className="text-xs text-muted-foreground mt-1">dias até meta</p>
          </div>

          <div className="p-4 bg-gradient-to-br from-primary/20 to-orange-500/20 rounded-2xl text-center border border-primary/30">
            <p className="text-xs font-semibold text-primary uppercase">Semanas</p>
            <p className="text-2xl font-bold text-primary mt-2">{Math.round(semanasParaMeta)}</p>
            <p className="text-xs text-muted-foreground mt-1">semanas até meta</p>
          </div>

          <div className="p-4 bg-gradient-to-br from-primary/20 to-orange-500/20 rounded-2xl text-center border border-primary/30">
            <p className="text-xs font-semibold text-primary uppercase">Meses</p>
            <p className="text-2xl font-bold text-primary mt-2">{Math.round(mesesParaMeta)}</p>
            <p className="text-xs text-muted-foreground mt-1">meses até meta</p>
          </div>
        </div>

        {/* Mensagem Motivacional */}
        <div className="p-4 bg-gradient-to-r from-primary/10 to-orange-500/10 rounded-2xl border border-primary/20">
          <p className="text-sm font-semibold text-foreground">{getMotivationalMessage()}</p>
        </div>
      </Card>

      {/* Marcos de Progresso */}
      <Card className="wellness-card">
        <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-orange-500" />
          Marcos de Progresso
        </h3>

        <div className="space-y-3">
          {marcos.map((marco, index) => (
            <div
              key={index}
              className="p-4 bg-secondary rounded-2xl border-2 border-transparent hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-primary" />
                    <p className="font-bold text-foreground">
                      {marco.kg_perdidos.toFixed(1)} kg perdidos
                    </p>
                    <span className="text-xs font-semibold text-primary bg-primary/20 px-2 py-1 rounded-full">
                      {marco.percentual.toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Peso: {marco.peso.toFixed(1)} kg
                  </p>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1 text-primary font-bold mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>{marco.meses}m</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {marco.dias} dias / {marco.semanas} semanas
                  </p>
                </div>
              </div>

              {/* Barra de progresso para o marco */}
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-orange-500 transition-all duration-500"
                  style={{ width: `${marco.percentual}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Meta Final */}
        <div className="mt-6 p-4 bg-gradient-to-r from-primary/20 to-orange-500/20 rounded-2xl border-2 border-primary/50">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-5 h-5 text-primary" />
                <p className="font-bold text-foreground text-lg">Meta Alcançada! 🎉</p>
              </div>
              <p className="text-sm text-muted-foreground">
                Você atingiu seu peso ideal de {pesoIdeal} kg
              </p>
            </div>

            <div className="text-right">
              <p className="text-2xl font-bold text-primary">{pesoAPerder.toFixed(1)} kg</p>
              <p className="text-xs text-muted-foreground">total perdido</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-primary/30">
            <p className="text-xs text-muted-foreground">
              ⏱️ Tempo estimado: <span className="font-bold text-foreground">{Math.round(mesesParaMeta)} meses</span>
            </p>
          </div>
        </div>
      </Card>

      {/* Dicas de Déficit Calórico */}
      <Card className="wellness-card bg-gradient-to-br from-primary/10 to-orange-500/10 border border-primary/20">
        <h3 className="text-sm font-bold mb-3 text-foreground">💡 Sobre Déficit Calórico</h3>
        <ul className="space-y-2 text-xs text-foreground">
          <li>• <span className="font-semibold">200-300 kcal:</span> Perda lenta e sustentável</li>
          <li>• <span className="font-semibold">500 kcal:</span> Recomendado (0,5kg/semana)</li>
          <li>• <span className="font-semibold">750 kcal:</span> Agressivo (0,75kg/semana)</li>
          <li>• <span className="font-semibold">1000 kcal:</span> Muito agressivo (1kg/semana)</li>
          <li>• Nunca reduza abaixo de 200 kcal sem orientação profissional</li>
        </ul>
      </Card>
    </div>
  );
}
