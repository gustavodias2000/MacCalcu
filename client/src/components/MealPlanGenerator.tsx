import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, UtensilsCrossed, Download, BookOpen } from 'lucide-react';
import RecipeModal, { receitasPorEstilo } from './RecipeModal';

/**
 * MEAL PLAN GENERATOR COMPONENT
 * Design: Wellness Organic Modern
 * Gerador inteligente de cardápios com múltiplos estilos alimentares e lista de compras automática
 */

interface MealPlanGeneratorProps {
  calorias: number;
  proteina: number;
  carboidratos: number;
  gordura: number;
  fibras: number;
  refeicoesDiarias: number;
  estiloAlimentar: string;
}

interface Ingrediente {
  nome: string;
  quantidade: number;
  unidade: string;
  categoria: string;
}

// Banco de dados de cardápios por estilo alimentar
const cardapiosPorEstilo = {
  tradicional: {
    nome: 'Tradicional Brasileiro',
    descricao: 'Cardápio com alimentos típicos da culinária brasileira',
    refeicoes: {
      cafe: ['Ovos mexidos', 'Pão francês', 'Queijo meia cura', 'Suco natural', 'Café com leite'],
      lanche1: ['Banana com aveia', 'Iogurte natural', 'Granola caseira'],
      almoco: ['Frango grelhado', 'Arroz branco', 'Feijão carioca', 'Salada mista', 'Batata doce'],
      lanche2: ['Maçã', 'Castanha de caju', 'Iogurte grego'],
      jantar: ['Peixe grelhado', 'Brócolis cozido', 'Arroz integral', 'Salada com azeite'],
      ceia: ['Leite morno', 'Biscoito integral'],
    },
    ingredientes: [
      { nome: 'Frango (peito)', quantidade: 3, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Peixe branco', quantidade: 1.5, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Ovos', quantidade: 36, unidade: 'unidades', categoria: 'Proteínas' },
      { nome: 'Queijo meia cura', quantidade: 0.5, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Iogurte natural', quantidade: 2, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Arroz branco', quantidade: 2, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Arroz integral', quantidade: 1, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Feijão carioca', quantidade: 1, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Pão francês', quantidade: 1, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Batata doce', quantidade: 2, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Aveia', quantidade: 0.5, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Brócolis', quantidade: 1.5, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Salada mista', quantidade: 2, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Tomate', quantidade: 1, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Maçã', quantidade: 2, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Banana', quantidade: 1.5, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Laranja', quantidade: 2, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Azeite de oliva', quantidade: 0.5, unidade: 'L', categoria: 'Óleos' },
      { nome: 'Leite integral', quantidade: 2, unidade: 'L', categoria: 'Laticínios' },
    ],
  },
  baixoCarbo: {
    nome: 'Baixo Carboidrato',
    descricao: 'Cardápio com redução de carboidratos e foco em proteínas e gorduras saudáveis',
    refeicoes: {
      cafe: ['Ovos mexidos com queijo', 'Abacate', 'Café com manteiga', 'Nozes'],
      lanche1: ['Queijo meia cura', 'Nozes', 'Azeitona'],
      almoco: ['Carne vermelha grelhada', 'Brócolis refogado', 'Abacate', 'Salada com azeite'],
      lanche2: ['Iogurte grego', 'Amêndoas', 'Coco ralado'],
      jantar: ['Salmão grelhado', 'Espinafre refogado', 'Abacate', 'Salada'],
      ceia: ['Queijo meia cura', 'Nozes'],
    },
    ingredientes: [
      { nome: 'Carne vermelha (alcatra)', quantidade: 2, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Frango (peito)', quantidade: 2, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Salmão', quantidade: 1.5, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Ovos', quantidade: 24, unidade: 'unidades', categoria: 'Proteínas' },
      { nome: 'Queijo meia cura', quantidade: 1, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Iogurte grego', quantidade: 1.5, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Abacate', quantidade: 3, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Nozes', quantidade: 0.5, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Amêndoas', quantidade: 0.5, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Coco ralado', quantidade: 0.3, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Azeitona', quantidade: 0.5, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Brócolis', quantidade: 2, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Espinafre', quantidade: 1, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Salada mista', quantidade: 2, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Azeite de oliva', quantidade: 0.75, unidade: 'L', categoria: 'Óleos' },
      { nome: 'Manteiga', quantidade: 0.3, unidade: 'kg', categoria: 'Óleos' },
      { nome: 'Café', quantidade: 0.25, unidade: 'kg', categoria: 'Bebidas' },
    ],
  },
  altaProteina: {
    nome: 'Alta Proteína',
    descricao: 'Cardápio com foco em proteína para ganho muscular',
    refeicoes: {
      cafe: ['Ovos mexidos', 'Frango desfiado', 'Pão integral', 'Leite com whey protein'],
      lanche1: ['Whey protein com frutas', 'Banana', 'Amendoim'],
      almoco: ['Frango grelhado', 'Arroz integral', 'Feijão', 'Salada', 'Batata doce'],
      lanche2: ['Iogurte grego', 'Granola', 'Mel'],
      jantar: ['Peixe grelhado', 'Batata cozida', 'Brócolis', 'Salada'],
      ceia: ['Caseína ou leite', 'Biscoito integral'],
    },
    ingredientes: [
      { nome: 'Frango (peito)', quantidade: 4, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Peixe branco', quantidade: 2, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Ovos', quantidade: 48, unidade: 'unidades', categoria: 'Proteínas' },
      { nome: 'Iogurte grego', quantidade: 2, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Whey protein', quantidade: 1, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Leite integral', quantidade: 3, unidade: 'L', categoria: 'Proteínas' },
      { nome: 'Arroz integral', quantidade: 2, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Feijão', quantidade: 1.5, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Batata doce', quantidade: 2.5, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Pão integral', quantidade: 1, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Aveia', quantidade: 0.75, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Banana', quantidade: 2, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Maçã', quantidade: 1.5, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Brócolis', quantidade: 2, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Salada mista', quantidade: 2.5, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Azeite de oliva', quantidade: 0.5, unidade: 'L', categoria: 'Óleos' },
      { nome: 'Amendoim', quantidade: 0.3, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Mel', quantidade: 0.5, unidade: 'kg', categoria: 'Adoçantes' },
    ],
  },
  vegetariano: {
    nome: 'Vegetariano',
    descricao: 'Cardápio sem carnes com proteínas alternativas',
    refeicoes: {
      cafe: ['Ovos mexidos', 'Pão integral', 'Queijo', 'Suco natural'],
      lanche1: ['Iogurte com granola', 'Banana', 'Mel'],
      almoco: ['Tofu grelhado', 'Arroz integral', 'Feijão', 'Salada', 'Batata doce'],
      lanche2: ['Castanha de caju', 'Maçã', 'Iogurte'],
      jantar: ['Lentilha cozida', 'Brócolis refogado', 'Batata', 'Salada com azeite'],
      ceia: ['Leite com mel', 'Biscoito integral'],
    },
    ingredientes: [
      { nome: 'Ovos', quantidade: 30, unidade: 'unidades', categoria: 'Proteínas' },
      { nome: 'Tofu', quantidade: 2, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Queijo meia cura', quantidade: 0.75, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Iogurte natural', quantidade: 2.5, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Leite integral', quantidade: 2.5, unidade: 'L', categoria: 'Proteínas' },
      { nome: 'Arroz integral', quantidade: 2, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Feijão', quantidade: 1.5, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Lentilha', quantidade: 1, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Pão integral', quantidade: 1, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Batata doce', quantidade: 2, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Aveia', quantidade: 0.5, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Brócolis', quantidade: 1.5, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Salada mista', quantidade: 2.5, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Castanha de caju', quantidade: 0.4, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Nozes', quantidade: 0.3, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Azeite de oliva', quantidade: 0.5, unidade: 'L', categoria: 'Óleos' },
      { nome: 'Banana', quantidade: 1.5, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Maçã', quantidade: 2, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Mel', quantidade: 0.4, unidade: 'kg', categoria: 'Adoçantes' },
    ],
  },
  figado: {
    nome: 'Foco em Gordura no Fígado',
    descricao: 'Cardápio para reduzir gordura hepática com alimentos anti-inflamatórios',
    refeicoes: {
      cafe: ['Ovos cozidos', 'Aveia com maçã', 'Chá verde', 'Mel'],
      lanche1: ['Maçã verde', 'Amêndoas', 'Chá de gengibre'],
      almoco: ['Peixe grelhado (ômega-3)', 'Arroz integral', 'Brócolis', 'Salada com azeite'],
      lanche2: ['Iogurte grego', 'Mirtilo', 'Nozes'],
      jantar: ['Frango magro', 'Batata doce', 'Espinafre refogado', 'Salada'],
      ceia: ['Chá de camomila', 'Maçã'],
    },
    ingredientes: [
      { nome: 'Frango (peito)', quantidade: 2.5, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Peixe (salmão/sardinha)', quantidade: 2, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Ovos', quantidade: 20, unidade: 'unidades', categoria: 'Proteínas' },
      { nome: 'Iogurte grego', quantidade: 1.5, unidade: 'kg', categoria: 'Proteínas' },
      { nome: 'Leite desnatado', quantidade: 2, unidade: 'L', categoria: 'Proteínas' },
      { nome: 'Arroz integral', quantidade: 1.5, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Batata doce', quantidade: 2, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Aveia', quantidade: 0.5, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Pão integral', quantidade: 0.5, unidade: 'kg', categoria: 'Carboidratos' },
      { nome: 'Brócolis', quantidade: 2, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Espinafre', quantidade: 1.5, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Salada mista', quantidade: 2.5, unidade: 'kg', categoria: 'Vegetais' },
      { nome: 'Maçã verde', quantidade: 2, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Mirtilo', quantidade: 0.5, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Laranja', quantidade: 1.5, unidade: 'kg', categoria: 'Frutas' },
      { nome: 'Abacate', quantidade: 1, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Nozes', quantidade: 0.3, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Amêndoas', quantidade: 0.3, unidade: 'kg', categoria: 'Gorduras' },
      { nome: 'Azeite de oliva', quantidade: 0.4, unidade: 'L', categoria: 'Óleos' },
      { nome: 'Chá verde', quantidade: 0.1, unidade: 'kg', categoria: 'Bebidas' },
      { nome: 'Gengibre fresco', quantidade: 0.2, unidade: 'kg', categoria: 'Temperos' },
      { nome: 'Mel', quantidade: 0.3, unidade: 'kg', categoria: 'Adoçantes' },
    ],
  },
};

export default function MealPlanGenerator({
  calorias,
  proteina,
  carboidratos,
  gordura,
  fibras,
  refeicoesDiarias,
  estiloAlimentar,
}: MealPlanGeneratorProps) {
  const [receitaSelecionada, setReceitaSelecionada] = useState<any>(null);
  const [modalAberto, setModalAberto] = useState(false);

  const cardapioSelecionado =
    cardapiosPorEstilo[estiloAlimentar as keyof typeof cardapiosPorEstilo] ||
    cardapiosPorEstilo.tradicional;

  const downloadLista = () => {
    const ingredientesPorCategoria = cardapioSelecionado.ingredientes.reduce(
      (acc: Record<string, Ingrediente[]>, ing: Ingrediente) => {
        if (!acc[ing.categoria]) acc[ing.categoria] = [];
        acc[ing.categoria].push(ing);
        return acc;
      },
      {} as Record<string, Ingrediente[]>
    );

    const texto = `LISTA DE COMPRAS - ${cardapioSelecionado.nome}\n\n${Object.entries(ingredientesPorCategoria)
      .map(
        ([categoria, ingredientes]: [string, Ingrediente[]]) =>
          `${categoria}:\n${ingredientes.map((ing: Ingrediente) => `- ${ing.nome}: ${ing.quantidade} ${ing.unidade}`).join('\n')}`
      )
      .join('\n\n')}`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(texto));
    element.setAttribute('download', `lista-compras-${estiloAlimentar}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleReceitaClick = (nomeRefeicao: string) => {
    const receitasDoEstilo = receitasPorEstilo[estiloAlimentar as keyof typeof receitasPorEstilo] || receitasPorEstilo.tradicional;
    const receita = receitasDoEstilo[nomeRefeicao];
    if (receita) {
      setReceitaSelecionada(receita);
      setModalAberto(true);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="wellness-card">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <UtensilsCrossed className="w-6 h-6 text-primary" />
              {cardapioSelecionado.nome}
            </h2>
            <p className="text-sm text-muted-foreground mt-2">{cardapioSelecionado.descricao}</p>
          </div>
        </div>

        <Tabs defaultValue="cardapio" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="cardapio">Cardápio Semanal</TabsTrigger>
            <TabsTrigger value="compras" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              Lista de Compras
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cardapio" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(cardapioSelecionado.refeicoes).map(([tipo, itens]) => {
                const nomeRefeicao: Record<string, string> = {
                  cafe: 'Café da Manhã',
                  lanche1: 'Lanche da Manhã',
                  almoco: 'Almoço',
                  lanche2: 'Lanche da Tarde',
                  jantar: 'Jantar',
                  ceia: 'Ceia',
                };

                return (
                  <Card key={tipo} className="p-4 bg-secondary border-border">
                    <h3 className="font-bold text-foreground mb-3">{nomeRefeicao[tipo]}</h3>
                    <ul className="space-y-2 mb-4">
                      {(itens as string[]).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {(itens as string[]).length > 0 && (
                      <Button
                        onClick={() => handleReceitaClick((itens as string[])[0])}
                        variant="outline"
                        size="sm"
                        className="w-full gap-2"
                      >
                        <BookOpen className="w-4 h-4" />
                        Ver Receita
                      </Button>
                    )}
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="compras" className="space-y-4 mt-6">
            <div className="flex justify-end mb-4">
              <Button onClick={downloadLista} className="gap-2">
                <Download className="w-4 h-4" />
                Baixar Lista
              </Button>
            </div>

            {Object.entries(
              cardapioSelecionado.ingredientes.reduce(
                (acc: Record<string, Ingrediente[]>, ing: Ingrediente) => {
                  if (!acc[ing.categoria]) acc[ing.categoria] = [];
                  acc[ing.categoria].push(ing);
                  return acc;
                },
                {} as Record<string, Ingrediente[]>
              )
            ).map(([categoria, ingredientes]: [string, Ingrediente[]]) => (
              <Card key={categoria} className="p-4 bg-secondary border-border">
                <h3 className="font-bold text-foreground mb-3">{categoria}</h3>
                <ul className="space-y-2">
                  {ingredientes.map((ing: Ingrediente, idx: number) => (
                    <li key={idx} className="flex items-center justify-between text-sm text-foreground">
                      <span className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 rounded" />
                        {ing.nome}
                      </span>
                      <span className="font-semibold text-primary">
                        {ing.quantidade} {ing.unidade}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </Card>

      <RecipeModal isOpen={modalAberto} onClose={() => setModalAberto(false)} receita={receitaSelecionada} />
    </div>
  );
}
