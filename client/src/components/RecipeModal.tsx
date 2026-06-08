import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, ChefHat, Flame, Lightbulb, X } from 'lucide-react';

/**
 * RECIPE MODAL COMPONENT
 * Design: Wellness Organic Modern
 * Modal interativo com receitas detalhadas, modo de preparo e tempo de cozimento
 */

interface Receita {
  nome: string;
  tempo: number;
  dificuldade: 'Fácil' | 'Médio' | 'Difícil';
  ingredientes: {
    nome: string;
    quantidade: string;
  }[];
  modoPreparo: {
    passo: number;
    descricao: string;
    tempo?: number;
  }[];
  dicas: string[];
  calorias?: number;
  proteina?: number;
  carboidratos?: number;
  gordura?: number;
}

interface RecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
  receita: Receita | null;
}

// Banco de dados de receitas por estilo alimentar
const receitasPorEstilo: Record<string, Record<string, Receita>> = {
  tradicional: {
    'Ovos mexidos': {
      nome: 'Ovos Mexidos com Queijo',
      tempo: 10,
      dificuldade: 'Fácil',
      ingredientes: [
        { nome: 'Ovos', quantidade: '3 unidades' },
        { nome: 'Queijo meia cura', quantidade: '50g' },
        { nome: 'Manteiga', quantidade: '1 colher de chá' },
        { nome: 'Sal e pimenta', quantidade: 'a gosto' },
      ],
      modoPreparo: [
        { passo: 1, descricao: 'Quebre os ovos em uma tigela e bata bem com um garfo', tempo: 2 },
        { passo: 2, descricao: 'Derreta a manteiga em uma frigideira em fogo médio', tempo: 1 },
        { passo: 3, descricao: 'Despeje os ovos batidos na frigideira', tempo: 1 },
        { passo: 4, descricao: 'Mexa constantemente com uma espátula de silicone', tempo: 5 },
        { passo: 5, descricao: 'Quando os ovos começarem a firmar, adicione o queijo ralado', tempo: 1 },
        { passo: 6, descricao: 'Tempere com sal e pimenta, mexa por mais 1 minuto e sirva', tempo: 1 },
      ],
      dicas: [
        'Não deixe os ovos cozinharem demais, retire do fogo quando ainda estiverem macios',
        'Use fogo médio para evitar que queimem',
        'Adicione o queijo nos últimos segundos para manter a textura',
      ],
      calorias: 280,
      proteina: 18,
      carboidratos: 2,
      gordura: 22,
    },
    'Frango grelhado': {
      nome: 'Frango Grelhado com Tempero',
      tempo: 25,
      dificuldade: 'Fácil',
      ingredientes: [
        { nome: 'Peito de frango', quantidade: '200g' },
        { nome: 'Limão', quantidade: '1/2 unidade' },
        { nome: 'Alho', quantidade: '2 dentes' },
        { nome: 'Azeite de oliva', quantidade: '1 colher de sopa' },
        { nome: 'Sal e pimenta', quantidade: 'a gosto' },
      ],
      modoPreparo: [
        { passo: 1, descricao: 'Limpe o frango e retire o excesso de gordura', tempo: 2 },
        { passo: 2, descricao: 'Pique o alho finamente e misture com azeite e suco de limão', tempo: 3 },
        { passo: 3, descricao: 'Tempere o frango com a mistura de alho e deixe descansar 10 minutos', tempo: 10 },
        { passo: 4, descricao: 'Aqueça a grelha ou frigideira em fogo alto', tempo: 2 },
        { passo: 5, descricao: 'Coloque o frango na grelha e cozinhe 12-15 minutos (6-7 min de cada lado)', tempo: 15 },
        { passo: 6, descricao: 'Verifique se está cozido (suco sai claro) e retire do fogo', tempo: 1 },
      ],
      dicas: [
        'Não mexa o frango enquanto cozinha para formar uma crosta dourada',
        'Use um termômetro de carne: 74°C é o ponto ideal',
        'Deixe descansar 5 minutos antes de servir para manter suculento',
      ],
      calorias: 240,
      proteina: 45,
      carboidratos: 0,
      gordura: 5,
    },
    'Peixe grelhado': {
      nome: 'Peixe Branco Grelhado',
      tempo: 20,
      dificuldade: 'Fácil',
      ingredientes: [
        { nome: 'Filé de peixe branco', quantidade: '180g' },
        { nome: 'Limão', quantidade: '1 unidade' },
        { nome: 'Ervas finas', quantidade: '1 colher de chá' },
        { nome: 'Azeite de oliva', quantidade: '1 colher de sopa' },
        { nome: 'Sal e pimenta', quantidade: 'a gosto' },
      ],
      modoPreparo: [
        { passo: 1, descricao: 'Limpe o peixe e seque bem com papel toalha', tempo: 2 },
        { passo: 2, descricao: 'Tempere o peixe com sal, pimenta e ervas finas', tempo: 2 },
        { passo: 3, descricao: 'Aqueça a grelha com um pouco de azeite', tempo: 3 },
        { passo: 4, descricao: 'Coloque o peixe na grelha e cozinhe 4-5 minutos de cada lado', tempo: 10 },
        { passo: 5, descricao: 'Esprema suco de limão fresco sobre o peixe', tempo: 1 },
        { passo: 6, descricao: 'Retire do fogo quando a carne ficar opaca e se desfiarem facilmente', tempo: 2 },
      ],
      dicas: [
        'Peixe cozinha rápido, não deixe demais ou fica seco',
        'O peixe está pronto quando se desfaz facilmente com um garfo',
        'Sirva imediatamente após cozinhar para melhor sabor',
      ],
      calorias: 220,
      proteina: 42,
      carboidratos: 0,
      gordura: 4,
    },
  },
  baixoCarbo: {
    'Ovos mexidos com queijo': {
      nome: 'Ovos Mexidos com Queijo Low-Carb',
      tempo: 10,
      dificuldade: 'Fácil',
      ingredientes: [
        { nome: 'Ovos', quantidade: '3 unidades' },
        { nome: 'Queijo meia cura', quantidade: '60g' },
        { nome: 'Manteiga', quantidade: '1 colher de sopa' },
        { nome: 'Sal e pimenta', quantidade: 'a gosto' },
      ],
      modoPreparo: [
        { passo: 1, descricao: 'Bata os ovos em uma tigela com sal e pimenta', tempo: 2 },
        { passo: 2, descricao: 'Derreta a manteiga em fogo médio', tempo: 1 },
        { passo: 3, descricao: 'Despeje os ovos e mexa constantemente', tempo: 5 },
        { passo: 4, descricao: 'Quando começarem a firmar, adicione o queijo ralado', tempo: 2 },
        { passo: 5, descricao: 'Mexa por mais 1 minuto e sirva imediatamente', tempo: 1 },
      ],
      dicas: [
        'Use queijo de boa qualidade para melhor sabor',
        'Não cozinhe demais para manter a textura cremosa',
        'Pode adicionar bacon crocante para mais sabor',
      ],
      calorias: 320,
      proteina: 20,
      carboidratos: 1,
      gordura: 26,
    },
    'Carne vermelha grelhada': {
      nome: 'Carne Vermelha Grelhada com Alho',
      tempo: 20,
      dificuldade: 'Fácil',
      ingredientes: [
        { nome: 'Alcatra ou filé', quantidade: '200g' },
        { nome: 'Alho', quantidade: '3 dentes' },
        { nome: 'Azeite de oliva', quantidade: '2 colheres de sopa' },
        { nome: 'Sal e pimenta', quantidade: 'a gosto' },
        { nome: 'Manteiga', quantidade: '1 colher de sopa' },
      ],
      modoPreparo: [
        { passo: 1, descricao: 'Retire a carne da geladeira 15 minutos antes de cozinhar', tempo: 15 },
        { passo: 2, descricao: 'Tempere generosamente com sal e pimenta', tempo: 2 },
        { passo: 3, descricao: 'Aqueça a grelha em fogo alto', tempo: 3 },
        { passo: 4, descricao: 'Coloque a carne na grelha e cozinhe 4-5 minutos de cada lado (para mal passada)', tempo: 10 },
        { passo: 5, descricao: 'Finalize com manteiga e alho picado', tempo: 2 },
        { passo: 6, descricao: 'Deixe descansar 5 minutos antes de servir', tempo: 5 },
      ],
      dicas: [
        'Não use garfo para virar a carne, use uma espátula',
        'Para carne bem passada, cozinhe 6-7 minutos de cada lado',
        'Deixe descansar para redistribuir os sucos',
      ],
      calorias: 380,
      proteina: 48,
      carboidratos: 0,
      gordura: 20,
    },
  },
  altaProteina: {
    'Frango desfiado': {
      nome: 'Frango Desfiado com Tempero',
      tempo: 30,
      dificuldade: 'Fácil',
      ingredientes: [
        { nome: 'Peito de frango', quantidade: '300g' },
        { nome: 'Cebola', quantidade: '1/2 unidade' },
        { nome: 'Alho', quantidade: '2 dentes' },
        { nome: 'Sal e pimenta', quantidade: 'a gosto' },
        { nome: 'Azeite', quantidade: '1 colher de sopa' },
      ],
      modoPreparo: [
        { passo: 1, descricao: 'Coloque o frango em uma panela com água e sal', tempo: 5 },
        { passo: 2, descricao: 'Cozinhe em fogo médio por 20-25 minutos até ficar macio', tempo: 25 },
        { passo: 3, descricao: 'Retire do fogo e deixe esfriar um pouco', tempo: 5 },
        { passo: 4, descricao: 'Desfie o frango com dois garfos em movimentos opostos', tempo: 5 },
        { passo: 5, descricao: 'Refogue em azeite com cebola e alho picados', tempo: 5 },
        { passo: 6, descricao: 'Tempere com sal e pimenta a gosto', tempo: 2 },
      ],
      dicas: [
        'Cozinhe o frango com a pele para manter mais úmido',
        'Desfie enquanto ainda está morno para facilitar',
        'Use o caldo para cozinhar arroz depois',
      ],
      calorias: 280,
      proteina: 52,
      carboidratos: 2,
      gordura: 6,
    },
  },
  vegetariano: {
    'Tofu grelhado': {
      nome: 'Tofu Grelhado com Tempero',
      tempo: 20,
      dificuldade: 'Médio',
      ingredientes: [
        { nome: 'Tofu firme', quantidade: '200g' },
        { nome: 'Azeite de oliva', quantidade: '2 colheres de sopa' },
        { nome: 'Molho de soja', quantidade: '2 colheres de sopa' },
        { nome: 'Gengibre fresco', quantidade: '1 colher de chá' },
        { nome: 'Alho', quantidade: '2 dentes' },
      ],
      modoPreparo: [
        { passo: 1, descricao: 'Retire o tofu da embalagem e escorra bem o líquido', tempo: 2 },
        { passo: 2, descricao: 'Corte o tofu em cubos de 2cm de espessura', tempo: 3 },
        { passo: 3, descricao: 'Prepare marinada com azeite, molho de soja, gengibre e alho', tempo: 2 },
        { passo: 4, descricao: 'Deixe o tofu na marinada por 15 minutos', tempo: 15 },
        { passo: 5, descricao: 'Aqueça a grelha e coloque o tofu', tempo: 3 },
        { passo: 6, descricao: 'Grelhe 3-4 minutos de cada lado até ficar dourado', tempo: 8 },
      ],
      dicas: [
        'Seque bem o tofu antes de marinar para absorver melhor os sabores',
        'Não mexa muito na grelha para não desmanchar',
        'Pode usar tofu macio se preferir mais cremoso',
      ],
      calorias: 180,
      proteina: 20,
      carboidratos: 3,
      gordura: 10,
    },
  },
  figado: {
    'Peixe salmão': {
      nome: 'Salmão Grelhado com Limão',
      tempo: 20,
      dificuldade: 'Fácil',
      ingredientes: [
        { nome: 'Filé de salmão', quantidade: '180g' },
        { nome: 'Limão', quantidade: '1 unidade' },
        { nome: 'Azeite de oliva', quantidade: '1 colher de sopa' },
        { nome: 'Alecrim fresco', quantidade: '1 ramo' },
        { nome: 'Sal e pimenta', quantidade: 'a gosto' },
      ],
      modoPreparo: [
        { passo: 1, descricao: 'Retire o salmão da geladeira 10 minutos antes', tempo: 10 },
        { passo: 2, descricao: 'Seque bem com papel toalha', tempo: 2 },
        { passo: 3, descricao: 'Tempere com sal, pimenta e alecrim', tempo: 2 },
        { passo: 4, descricao: 'Aqueça a grelha com um pouco de azeite', tempo: 3 },
        { passo: 5, descricao: 'Coloque o salmão com a pele para baixo e cozinhe 5-6 minutos', tempo: 6 },
        { passo: 6, descricao: 'Vire e cozinhe mais 3-4 minutos, finalize com limão', tempo: 4 },
      ],
      dicas: [
        'O salmão é rico em ômega-3, ótimo para saúde do fígado',
        'Não cozinhe demais para manter a textura úmida',
        'Sirva com vegetais verdes para potencializar os benefícios',
      ],
      calorias: 280,
      proteina: 35,
      carboidratos: 0,
      gordura: 15,
    },
  },
};

export default function RecipeModal({ isOpen, onClose, receita }: RecipeModalProps) {
  const [pasoAtual, setPasoAtual] = useState(0);

  if (!receita) return null;

  const tempoTotal = receita.modoPreparo.reduce((acc, passo) => acc + (passo.tempo || 0), 0);
  const dificuldadeColor = {
    Fácil: 'text-green-600',
    Médio: 'text-yellow-600',
    Difícil: 'text-red-600',
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">{receita.nome}</DialogTitle>
        </DialogHeader>

        {/* Info Cards */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          <Card className="p-3 bg-secondary text-center">
            <Clock className="w-4 h-4 mx-auto mb-1 text-primary" />
            <p className="text-xs text-muted-foreground">Tempo</p>
            <p className="font-bold text-foreground">{receita.tempo}min</p>
          </Card>
          <Card className="p-3 bg-secondary text-center">
            <ChefHat className="w-4 h-4 mx-auto mb-1 text-primary" />
            <p className="text-xs text-muted-foreground">Dificuldade</p>
            <p className={`font-bold ${dificuldadeColor[receita.dificuldade]}`}>{receita.dificuldade}</p>
          </Card>
          {receita.calorias && (
            <Card className="p-3 bg-secondary text-center">
              <Flame className="w-4 h-4 mx-auto mb-1 text-orange-500" />
              <p className="text-xs text-muted-foreground">Calorias</p>
              <p className="font-bold text-foreground">{receita.calorias}kcal</p>
            </Card>
          )}
          {receita.proteina && (
            <Card className="p-3 bg-secondary text-center">
              <p className="text-xs text-muted-foreground">Proteína</p>
              <p className="font-bold text-primary">{receita.proteina}g</p>
            </Card>
          )}
        </div>

        {/* Ingredientes */}
        <div className="mb-6">
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Ingredientes
          </h3>
          <ul className="space-y-2">
            {receita.ingredientes.map((ing, idx) => (
              <li key={idx} className="flex items-center justify-between text-sm text-foreground">
                <span className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded" />
                  {ing.nome}
                </span>
                <span className="font-semibold text-primary">{ing.quantidade}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Modo de Preparo */}
        <div className="mb-6">
          <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Modo de Preparo
          </h3>

          {/* Passo Atual */}
          <Card className="p-4 bg-gradient-to-r from-primary/20 to-orange-500/20 border-primary/50 mb-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-primary uppercase mb-1">
                  Passo {pasoAtual + 1} de {receita.modoPreparo.length}
                </p>
                <p className="text-lg font-bold text-foreground">{receita.modoPreparo[pasoAtual].descricao}</p>
              </div>
              {receita.modoPreparo[pasoAtual].tempo && (
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Tempo</p>
                  <p className="text-2xl font-bold text-primary">{receita.modoPreparo[pasoAtual].tempo}min</p>
                </div>
              )}
            </div>

            {/* Progresso */}
            <div className="w-full bg-border rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-orange-500 transition-all duration-300"
                style={{ width: `${((pasoAtual + 1) / receita.modoPreparo.length) * 100}%` }}
              />
            </div>
          </Card>

          {/* Botões de Navegação */}
          <div className="flex gap-2 mb-4">
            <Button
              onClick={() => setPasoAtual(Math.max(0, pasoAtual - 1))}
              disabled={pasoAtual === 0}
              variant="outline"
              className="flex-1"
            >
              ← Anterior
            </Button>
            <Button
              onClick={() => setPasoAtual(Math.min(receita.modoPreparo.length - 1, pasoAtual + 1))}
              disabled={pasoAtual === receita.modoPreparo.length - 1}
              className="flex-1"
            >
              Próximo →
            </Button>
          </div>

          {/* Timeline de Passos */}
          <div className="space-y-2 mb-4">
            {receita.modoPreparo.map((passo, idx) => (
              <button
                key={idx}
                onClick={() => setPasoAtual(idx)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  idx === pasoAtual
                    ? 'bg-primary/20 border-2 border-primary'
                    : idx < pasoAtual
                      ? 'bg-green-500/10 border border-green-500/30'
                      : 'bg-secondary border border-border'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      idx < pasoAtual
                        ? 'bg-green-500 text-white'
                        : idx === pasoAtual
                          ? 'bg-primary text-white'
                          : 'bg-border text-foreground'
                    }`}
                  >
                    {idx < pasoAtual ? '✓' : idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-sm">{passo.descricao}</p>
                    {passo.tempo && <p className="text-xs text-muted-foreground">{passo.tempo} minutos</p>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Dicas */}
        <div className="mb-6">
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-yellow-500" />
            Dicas Importantes
          </h3>
          <ul className="space-y-2">
            {receita.dicas.map((dica, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-foreground">
                <span className="text-yellow-500 font-bold">•</span>
                <span>{dica}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Informações Nutricionais */}
        {receita.proteina && (
          <Card className="p-4 bg-secondary border-border">
            <h3 className="font-bold text-foreground mb-3">Informações Nutricionais (por porção)</h3>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Calorias</p>
                <p className="font-bold text-foreground">{receita.calorias}kcal</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Proteína</p>
                <p className="font-bold text-primary">{receita.proteina}g</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Carbs</p>
                <p className="font-bold text-orange-500">{receita.carboidratos}g</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Gordura</p>
                <p className="font-bold text-yellow-600">{receita.gordura}g</p>
              </div>
            </div>
          </Card>
        )}
      </DialogContent>
    </Dialog>
  );
}

export { receitasPorEstilo };
