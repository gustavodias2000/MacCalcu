import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRightLeft, Check, X } from 'lucide-react';

/**
 * FOOD SUBSTITUTION MODAL COMPONENT
 * Design: Wellness Organic Modern
 * Modal para substituição de alimentos com manutenção de macronutrientes
 */

interface Alimento {
  nome: string;
  calorias: number;
  proteina: number;
  carboidratos: number;
  gordura: number;
  fibras: number;
}

interface Categoria {
  nome: string;
  alimentos: Alimento[];
}

interface FoodSubstitutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  alimentoAtual: string;
  categoria: string;
  onSubstitute: (novoAlimento: string, categoria: string) => void;
}

// Banco de dados de substituições por categoria
const substituicoesDisponiveis: Record<string, Categoria> = {
  proteinas: {
    nome: 'Proteínas',
    alimentos: [
      { nome: 'Frango (peito)', calorias: 165, proteina: 31, carboidratos: 0, gordura: 3.6, fibras: 0 },
      { nome: 'Peixe branco', calorias: 82, proteina: 17.4, carboidratos: 0, gordura: 0.7, fibras: 0 },
      { nome: 'Salmão', calorias: 208, proteina: 20, carboidratos: 0, gordura: 13, fibras: 0 },
      { nome: 'Carne vermelha (alcatra)', calorias: 180, proteina: 26, carboidratos: 0, gordura: 8, fibras: 0 },
      { nome: 'Ovos', calorias: 155, proteina: 13, carboidratos: 1.1, gordura: 11, fibras: 0 },
      { nome: 'Tofu', calorias: 76, proteina: 8, carboidratos: 1.9, gordura: 4.8, fibras: 0.4 },
      { nome: 'Iogurte grego', calorias: 59, proteina: 10, carboidratos: 3.3, gordura: 0.4, fibras: 0 },
      { nome: 'Queijo meia cura', calorias: 402, proteina: 25, carboidratos: 1.3, gordura: 33, fibras: 0 },
      { nome: 'Lentilha cozida', calorias: 116, proteina: 9, carboidratos: 20, gordura: 0.4, fibras: 3.8 },
      { nome: 'Grão-de-bico cozido', calorias: 134, proteina: 7.3, carboidratos: 22, gordura: 2.1, fibras: 4.3 },
    ],
  },
  carboidratos: {
    nome: 'Carboidratos',
    alimentos: [
      { nome: 'Arroz branco', calorias: 130, proteina: 2.7, carboidratos: 28, gordura: 0.3, fibras: 0.4 },
      { nome: 'Arroz integral', calorias: 111, proteina: 2.6, carboidratos: 23, gordura: 0.9, fibras: 1.8 },
      { nome: 'Batata doce', calorias: 86, proteina: 1.6, carboidratos: 20, gordura: 0.1, fibras: 3 },
      { nome: 'Batata branca', calorias: 77, proteina: 2, carboidratos: 17, gordura: 0.1, fibras: 1.1 },
      { nome: 'Aveia', calorias: 389, proteina: 16.9, carboidratos: 66, gordura: 6.9, fibras: 10.6 },
      { nome: 'Pão integral', calorias: 265, proteina: 8.7, carboidratos: 49, gordura: 3.3, fibras: 6.8 },
      { nome: 'Pão francês', calorias: 280, proteina: 9, carboidratos: 56, gordura: 1.5, fibras: 2.7 },
      { nome: 'Feijão carioca', calorias: 132, proteina: 8.7, carboidratos: 24, gordura: 0.5, fibras: 6.4 },
      { nome: 'Macarrão integral', calorias: 124, proteina: 5.3, carboidratos: 25, gordura: 0.5, fibras: 1.8 },
      { nome: 'Quinoa cozida', calorias: 120, proteina: 4.4, carboidratos: 21, gordura: 1.9, fibras: 2.8 },
    ],
  },
  vegetais: {
    nome: 'Vegetais',
    alimentos: [
      { nome: 'Brócolis', calorias: 34, proteina: 2.8, carboidratos: 7, gordura: 0.4, fibras: 2.4 },
      { nome: 'Espinafre', calorias: 23, proteina: 2.9, carboidratos: 3.6, gordura: 0.4, fibras: 2.2 },
      { nome: 'Couve', calorias: 49, proteina: 3.3, carboidratos: 8.8, gordura: 0.9, fibras: 1.3 },
      { nome: 'Cenoura', calorias: 41, proteina: 0.9, carboidratos: 10, gordura: 0.2, fibras: 2.8 },
      { nome: 'Abóbora', calorias: 26, proteina: 1, carboidratos: 5, gordura: 0.1, fibras: 1.1 },
      { nome: 'Tomate', calorias: 18, proteina: 0.9, carboidratos: 3.9, gordura: 0.2, fibras: 1.2 },
      { nome: 'Alface', calorias: 15, proteina: 1.4, carboidratos: 2.9, gordura: 0.2, fibras: 1.3 },
      { nome: 'Pepino', calorias: 16, proteina: 0.7, carboidratos: 3.6, gordura: 0.1, fibras: 0.5 },
      { nome: 'Abobrinha', calorias: 21, proteina: 1.5, carboidratos: 3.5, gordura: 0.4, fibras: 1 },
      { nome: 'Repolho', calorias: 25, proteina: 1.3, carboidratos: 5.8, gordura: 0.1, fibras: 2.4 },
    ],
  },
  frutas: {
    nome: 'Frutas',
    alimentos: [
      { nome: 'Maçã', calorias: 52, proteina: 0.3, carboidratos: 14, gordura: 0.2, fibras: 2.4 },
      { nome: 'Banana', calorias: 89, proteina: 1.1, carboidratos: 23, gordura: 0.3, fibras: 2.6 },
      { nome: 'Laranja', calorias: 47, proteina: 0.7, carboidratos: 12, gordura: 0.3, fibras: 2.4 },
      { nome: 'Morango', calorias: 32, proteina: 0.7, carboidratos: 7.7, gordura: 0.3, fibras: 2 },
      { nome: 'Melancia', calorias: 30, proteina: 0.6, carboidratos: 7.6, gordura: 0.2, fibras: 0.4 },
      { nome: 'Melão', calorias: 34, proteina: 0.8, carboidratos: 8, gordura: 0.2, fibras: 0.9 },
      { nome: 'Abacaxi', calorias: 50, proteina: 0.5, carboidratos: 13, gordura: 0.1, fibras: 1.4 },
      { nome: 'Mirtilo', calorias: 57, proteina: 0.7, carboidratos: 14, gordura: 0.3, fibras: 2.4 },
      { nome: 'Maracujá', calorias: 97, proteina: 2.2, carboidratos: 23, gordura: 0.7, fibras: 10.4 },
      { nome: 'Pera', calorias: 57, proteina: 0.4, carboidratos: 15, gordura: 0.1, fibras: 3.1 },
    ],
  },
  gorduras: {
    nome: 'Gorduras Saudáveis',
    alimentos: [
      { nome: 'Abacate', calorias: 160, proteina: 2, carboidratos: 9, gordura: 15, fibras: 7 },
      { nome: 'Nozes', calorias: 654, proteina: 9.3, carboidratos: 14, gordura: 65, fibras: 6.7 },
      { nome: 'Amêndoas', calorias: 579, proteina: 21, carboidratos: 22, gordura: 50, fibras: 12.5 },
      { nome: 'Castanha de caju', calorias: 553, proteina: 18, carboidratos: 30, gordura: 44, fibras: 3.3 },
      { nome: 'Amendoim', calorias: 567, proteina: 25, carboidratos: 16, gordura: 49, fibras: 6 },
      { nome: 'Azeite de oliva', calorias: 884, proteina: 0, carboidratos: 0, gordura: 100, fibras: 0 },
      { nome: 'Manteiga', calorias: 717, proteina: 0.9, carboidratos: 0.1, gordura: 81, fibras: 0 },
      { nome: 'Coco ralado', calorias: 354, proteina: 3.3, carboidratos: 15, gordura: 33, fibras: 9 },
      { nome: 'Azeitona', calorias: 115, proteina: 0.8, carboidratos: 6, gordura: 10, fibras: 1.6 },
      { nome: 'Sementes de girassol', calorias: 584, proteina: 20, carboidratos: 20, gordura: 51, fibras: 8.6 },
    ],
  },
};

export default function FoodSubstitutionModal({
  isOpen,
  onClose,
  alimentoAtual,
  categoria,
  onSubstitute,
}: FoodSubstitutionModalProps) {
  const [selecionado, setSelecionado] = useState<string | null>(null);

  const categoriaDados = substituicoesDisponiveis[categoria];
  if (!categoriaDados) return null;

  const alimentoAtualDados = categoriaDados.alimentos.find((a) => a.nome === alimentoAtual);
  if (!alimentoAtualDados) return null;

  const handleSubstitute = () => {
    if (selecionado) {
      onSubstitute(selecionado, categoria);
      setSelecionado(null);
      onClose();
    }
  };

  const calcularDiferenca = (novoAlimento: Alimento) => {
    return {
      calorias: novoAlimento.calorias - alimentoAtualDados.calorias,
      proteina: novoAlimento.proteina - alimentoAtualDados.proteina,
      carboidratos: novoAlimento.carboidratos - alimentoAtualDados.carboidratos,
      gordura: novoAlimento.gordura - alimentoAtualDados.gordura,
      fibras: novoAlimento.fibras - alimentoAtualDados.fibras,
    };
  };

  const getImpactoColor = (valor: number) => {
    if (valor === 0) return 'text-muted-foreground';
    if (valor > 0) return 'text-orange-600';
    return 'text-green-600';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground flex items-center gap-2">
            <ArrowRightLeft className="w-6 h-6 text-primary" />
            Substituir: {alimentoAtual}
          </DialogTitle>
        </DialogHeader>

        {/* Alimento Atual */}
        <Card className="p-4 bg-gradient-to-r from-primary/10 to-orange-500/10 border-primary/50">
          <h3 className="font-bold text-foreground mb-3">Alimento Atual</h3>
          <div className="grid grid-cols-5 gap-2 text-center text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Calorias</p>
              <p className="font-bold text-foreground">{alimentoAtualDados.calorias}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Proteína</p>
              <p className="font-bold text-primary">{alimentoAtualDados.proteina.toFixed(1)}g</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Carbs</p>
              <p className="font-bold text-orange-500">{alimentoAtualDados.carboidratos.toFixed(1)}g</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Gordura</p>
              <p className="font-bold text-yellow-600">{alimentoAtualDados.gordura.toFixed(1)}g</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Fibras</p>
              <p className="font-bold text-green-600">{alimentoAtualDados.fibras.toFixed(1)}g</p>
            </div>
          </div>
        </Card>

        {/* Alternativas */}
        <div>
          <h3 className="font-bold text-foreground mb-4">Alimentos Alternativos</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {categoriaDados.alimentos.map((alimento) => {
              const diferenca = calcularDiferenca(alimento);
              const isSelected = selecionado === alimento.nome;

              return (
                <button
                  key={alimento.nome}
                  onClick={() => setSelecionado(isSelected ? null : alimento.nome)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'bg-primary/20 border-primary'
                      : 'bg-secondary border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-foreground">{alimento.nome}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {alimento.calorias} kcal • {alimento.proteina.toFixed(1)}g proteína
                      </p>
                    </div>
                    {isSelected && <Check className="w-5 h-5 text-primary" />}
                  </div>

                  {/* Impacto Nutricional */}
                  <div className="grid grid-cols-5 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground mb-1">Calorias</p>
                      <p className={`font-semibold ${getImpactoColor(diferenca.calorias)}`}>
                        {diferenca.calorias > 0 ? '+' : ''}{diferenca.calorias.toFixed(0)}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Proteína</p>
                      <p className={`font-semibold ${getImpactoColor(diferenca.proteina)}`}>
                        {diferenca.proteina > 0 ? '+' : ''}{diferenca.proteina.toFixed(1)}g
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Carbs</p>
                      <p className={`font-semibold ${getImpactoColor(diferenca.carboidratos)}`}>
                        {diferenca.carboidratos > 0 ? '+' : ''}{diferenca.carboidratos.toFixed(1)}g
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Gordura</p>
                      <p className={`font-semibold ${getImpactoColor(diferenca.gordura)}`}>
                        {diferenca.gordura > 0 ? '+' : ''}{diferenca.gordura.toFixed(1)}g
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Fibras</p>
                      <p className={`font-semibold ${getImpactoColor(diferenca.fibras)}`}>
                        {diferenca.fibras > 0 ? '+' : ''}{diferenca.fibras.toFixed(1)}g
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button onClick={onClose} variant="outline" className="flex-1">
            <X className="w-4 h-4 mr-2" />
            Cancelar
          </Button>
          <Button
            onClick={handleSubstitute}
            disabled={!selecionado}
            className="flex-1"
          >
            <ArrowRightLeft className="w-4 h-4 mr-2" />
            Substituir
          </Button>
        </div>

        {/* Legenda */}
        <div className="text-xs text-muted-foreground bg-secondary p-3 rounded-lg">
          <p className="font-semibold mb-2">💡 Legenda de Impacto:</p>
          <p>
            <span className="text-green-600 font-semibold">Verde</span> = Reduz macronutriente |{' '}
            <span className="text-orange-600 font-semibold">Laranja</span> = Aumenta macronutriente
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { substituicoesDisponiveis };
