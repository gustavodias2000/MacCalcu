import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, TrendingDown, Calendar, Weight } from 'lucide-react';
import { HistoryItem, useCalculationHistory } from '@/hooks/useCalculationHistory';
import { toast } from 'sonner';

/**
 * CALCULATION HISTORY COMPONENT
 * Exibe histórico de cálculos com localStorage
 * Permite visualizar progresso e comparar resultados
 */

interface CalculationHistoryProps {
  onSelectHistory?: (item: HistoryItem) => void;
}

export default function CalculationHistory({ onSelectHistory }: CalculationHistoryProps) {
  const { history, clearHistory, removeFromHistory, calculateProgress } = useCalculationHistory();

  if (history.length === 0) {
    return (
      <Card className="wellness-card text-center py-12">
        <div className="space-y-4">
          <div className="text-5xl">📊</div>
          <p className="text-muted-foreground">Nenhum cálculo no histórico ainda.</p>
          <p className="text-sm text-muted-foreground">
            Seus cálculos aparecerão aqui para acompanhar seu progresso!
          </p>
        </div>
      </Card>
    );
  }

  const handleRemove = (id: string) => {
    removeFromHistory(id);
    toast.success('Cálculo removido do histórico');
  };

  const handleClearAll = () => {
    if (window.confirm('Tem certeza que deseja limpar todo o histórico?')) {
      clearHistory();
      toast.success('Histórico limpo com sucesso');
    }
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getIMCColor = (classificacao: string): string => {
    switch (classificacao) {
      case 'Magreza':
        return 'text-blue-600 bg-blue-50 dark:bg-blue-950/30';
      case 'Normal':
        return 'text-green-600 bg-green-50 dark:bg-green-950/30';
      case 'Sobrepeso':
        return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/30';
      case 'Obesidade Grau I':
        return 'text-orange-600 bg-orange-50 dark:bg-orange-950/30';
      case 'Obesidade Grau II':
        return 'text-red-600 bg-red-50 dark:bg-red-950/30';
      case 'Obesidade Grau III':
        return 'text-red-700 bg-red-100 dark:bg-red-950/50';
      default:
        return 'text-gray-600 bg-gray-50 dark:bg-gray-950/30';
    }
  };

  return (
    <div className="space-y-4">
      {/* Header com botão limpar */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Histórico de Cálculos</h3>
        {history.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearAll}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Limpar Tudo
          </Button>
        )}
      </div>

      {/* Timeline de Histórico */}
      <div className="space-y-3">
        {history.map((item, index) => {
          const previousItem = history[index + 1];
          const progress = previousItem ? calculateProgress(item, previousItem) : null;

          return (
            <Card
              key={item.id}
              className="wellness-card overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => onSelectHistory?.(item)}
            >
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                {/* Data */}
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary opacity-60" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Data</p>
                    <p className="font-semibold text-foreground">{formatDate(item.data)}</p>
                  </div>
                </div>

                {/* Peso */}
                <div className="flex items-center gap-2">
                  <Weight className="w-5 h-5 text-orange-500 opacity-60" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Peso</p>
                    <p className="font-semibold text-foreground">{item.pesoAtual.toFixed(1)} kg</p>
                  </div>
                </div>

                {/* IMC */}
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">IMC</p>
                  <div className={`inline-block px-3 py-1 rounded-full font-semibold text-sm ${getIMCColor(item.classificacaoIMC)}`}>
                    {item.imc.toFixed(1)} - {item.classificacaoIMC}
                  </div>
                </div>

                {/* Progresso (se houver item anterior) */}
                {progress && (
                  <div className="flex items-center gap-2">
                    <TrendingDown className={`w-5 h-5 ${progress.pesoDifference > 0 ? 'text-green-500' : 'text-gray-400'} opacity-60`} />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Progresso</p>
                      <p className={`font-semibold ${progress.pesoDifference > 0 ? 'text-green-600' : 'text-gray-600'}`}>
                        {progress.pesoDifference > 0 ? '-' : ''}{Math.abs(progress.pesoDifference).toFixed(1)} kg
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {progress.diasDecorridos} dias
                      </p>
                    </div>
                  </div>
                )}

                {/* Botão Remover */}
                <div className="flex justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(item.id);
                    }}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Detalhes Expandidos */}
              <div className="mt-4 pt-4 border-t border-border grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Calorias</p>
                  <p className="font-semibold text-foreground">{item.calorias} kcal</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Proteína</p>
                  <p className="font-semibold text-foreground">{item.proteina.toFixed(1)}g</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Carbos</p>
                  <p className="font-semibold text-foreground">{item.carboidratos.toFixed(1)}g</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Gordura</p>
                  <p className="font-semibold text-foreground">{item.gordura.toFixed(1)}g</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Preferência</p>
                  <p className="font-semibold text-foreground capitalize">{item.preferenciaDietetica}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Resumo Geral */}
      {history.length > 1 && (
        <Card className="wellness-card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total de Cálculos</p>
              <p className="text-2xl font-bold text-foreground">{history.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Período Acompanhado</p>
              <p className="text-2xl font-bold text-foreground">
                {Math.floor(
                  (new Date(history[0].data).getTime() - new Date(history[history.length - 1].data).getTime()) /
                    (1000 * 60 * 60 * 24)
                )}{' '}
                dias
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Variação Total de Peso</p>
              <p className={`text-2xl font-bold ${history[0].pesoAtual < history[history.length - 1].pesoAtual ? 'text-green-600' : 'text-gray-600'}`}>
                {history[0].pesoAtual < history[history.length - 1].pesoAtual ? '-' : '+'}
                {Math.abs(history[0].pesoAtual - history[history.length - 1].pesoAtual).toFixed(1)} kg
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
