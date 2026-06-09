import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Moon, Sun, Download, Printer } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import ResultsDisplay from '@/components/ResultsDisplay';
import ChartsDisplay from '@/components/ChartsDisplay';
import MealPlanDisplay from '@/components/MealPlanDisplay';
import MealPlanGenerator from '@/components/MealPlanGenerator';
import ProgressBar from '@/components/ProgressBar';
import ProgressSimulator from '@/components/ProgressSimulator';
import ExerciseRecommendations from '@/components/ExerciseRecommendations';
import { usePDFExport } from '@/hooks/usePDFExport';
import { toast } from 'sonner';

/**
 * HOME PAGE - Calculadora de Emagrecimento e Macronutrientes
 * Design: Wellness Organic Modern
 * - Paleta: Verde-menta, coral-suave, bege-creme
 * - Tipografia: Playfair Display (títulos), Nunito (corpo)
 * - Animações: Suaves e fluidas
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

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({
    pesoAtual: '',
    pesoIdeal: '',
    altura: '',
    idade: '',
    sexo: 'masculino',
    refeicoesDiarias: '5',
    preferenciaDietetica: 'normal',
    estiloAlimentar: 'tradicional',
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [mealPlan, setMealPlan] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [activeTab, setActiveTab] = useState('calculator');
  const { generatePDF } = usePDFExport();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.pesoAtual || !formData.pesoIdeal || !formData.altura || !formData.idade) {
      toast.error('Por favor, preencha todos os campos');
      return false;
    }

    const peso = parseFloat(formData.pesoAtual);
    const pesoIdeal = parseFloat(formData.pesoIdeal);
    const altura = parseFloat(formData.altura);
    const idade = parseFloat(formData.idade);

    if (peso <= 0 || pesoIdeal <= 0 || altura <= 0 || idade <= 0) {
      toast.error('Os valores devem ser maiores que zero');
      return false;
    }

    if (altura < 50 || altura > 250) {
      toast.error('Altura deve estar entre 50cm e 250cm');
      return false;
    }

    if (idade < 10 || idade > 120) {
      toast.error('Idade deve estar entre 10 e 120 anos');
      return false;
    }

    return true;
  };

  const calculateMacros = () => {
    if (!validateForm()) return;

    setIsCalculating(true);

    try {
      const pesoAtual = parseFloat(formData.pesoAtual);
      const pesoIdeal = parseFloat(formData.pesoIdeal);
      const altura = parseFloat(formData.altura) / 100; // Converter para metros
      const idade = parseFloat(formData.idade);

      // 1. Calorias para Emagrecimento
      const calorias = pesoAtual * 20;

      // 2. Proteína
      const proteina = pesoIdeal * 1.8;

      // 3. Gordura
      const gordura = pesoAtual * 0.7;

      // 4. Fibras
      const fibras = (calorias / 1000) * 14;

      // 5. Carboidratos
      const caloriasDaProteina = proteina * 4;
      const caloriasDaGordura = gordura * 9;
      const carboidratos = (calorias - caloriasDaProteina - caloriasDaGordura) / 4;

      // 6. IMC
      const imcAtual = pesoAtual / (altura * altura);

      // 7. Classificação do IMC
      let classificacaoIMC = '';
      if (imcAtual < 18.5) classificacaoIMC = 'Magreza';
      else if (imcAtual < 25) classificacaoIMC = 'Normal';
      else if (imcAtual < 30) classificacaoIMC = 'Sobrepeso';
      else if (imcAtual < 35) classificacaoIMC = 'Obesidade Grau I';
      else if (imcAtual < 40) classificacaoIMC = 'Obesidade Grau II';
      else classificacaoIMC = 'Obesidade Grau III';

      const newResults: CalculationResults = {
        calorias: Math.round(calorias),
        proteina: Math.round(proteina * 10) / 10,
        gordura: Math.round(gordura * 10) / 10,
        carboidratos: Math.round(carboidratos * 10) / 10,
        fibras: Math.round(fibras * 10) / 10,
        imcAtual: Math.round(imcAtual * 10) / 10,
        classificacaoIMC,
      };

      setResults(newResults);

      // Gerar cardápio automático
      generateMealPlan(newResults);

      // Navegar automaticamente para aba Resultados
      setActiveTab('results');

      toast.success('Cálculos realizados com sucesso!');
      
      // Scroll para o topo
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      toast.error('Erro ao calcular macronutrientes');
      console.error(error);
    } finally {
      setIsCalculating(false);
    }
  };

  const generateMealPlan = (macros: CalculationResults) => {
    // Implementação do cardápio será feita no componente MealPlanDisplay
    const refeicoes = parseInt(formData.refeicoesDiarias);
    setMealPlan({
      calorias: macros.calorias,
      proteina: macros.proteina,
      carboidratos: macros.carboidratos,
      gordura: macros.gordura,
      fibras: macros.fibras,
      refeicoesDiarias: refeicoes,
      preferenciaDietetica: formData.preferenciaDietetica,
      estiloAlimentar: formData.estiloAlimentar,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    if (!results) {
      toast.error('Nenhum resultado para exportar');
      return;
    }
    generatePDF(formData, results, mealPlan);
    toast.success('PDF gerado com sucesso!');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">💪</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">MacroCalc</h1>
              <p className="text-xs text-muted-foreground">Seu guia nutricional</p>
            </div>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-secondary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 space-y-8">
        {/* Hero Section */}
        <section className="relative rounded-3xl overflow-hidden mb-12">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663204426532/kFfBj5XacjkrTdNXceYPso/hero-wellness-AJeGu6mQXfa4fQTddsmAQd.webp"
            alt="Wellness Hero"
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex items-center">
            <div className="pl-6 md:pl-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Seu Plano Nutricional Personalizado
              </h2>
              <p className="text-white/90 text-sm md:text-base max-w-md">
                Calcule suas calorias e macronutrientes de forma precisa e receba um cardápio automático
              </p>
            </div>
          </div>
        </section>

        {/* Tabs Layout */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-secondary rounded-full p-1">
            <TabsTrigger value="calculator" className="rounded-full">
              Calculadora
            </TabsTrigger>
            <TabsTrigger value="results" className="rounded-full">
              Resultados
            </TabsTrigger>
            <TabsTrigger value="cardapio" className="rounded-full">
              Cardápio
            </TabsTrigger>
          </TabsList>

          {/* Calculator Tab */}
          <TabsContent value="calculator" className="space-y-6">
            <Card className="wellness-card">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Dados Pessoais</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="pesoAtual" className="font-semibold text-sm font-semibold">
                    Peso Atual (kg) *
                  </Label>
                  <Input
                    id="pesoAtual"
                    name="pesoAtual"
                    type="number"
                    step="0.1"
                    placeholder="Ex: 85"
                    value={formData.pesoAtual}
                    onChange={handleInputChange}
                    className="input-wellness"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pesoIdeal" className="font-semibold text-sm font-semibold">
                    Peso Ideal (kg) *
                  </Label>
                  <Input
                    id="pesoIdeal"
                    name="pesoIdeal"
                    type="number"
                    step="0.1"
                    placeholder="Ex: 75"
                    value={formData.pesoIdeal}
                    onChange={handleInputChange}
                    className="input-wellness"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="altura" className="font-semibold text-sm font-semibold">
                    Altura (cm) *
                  </Label>
                  <Input
                    id="altura"
                    name="altura"
                    type="number"
                    step="0.1"
                    placeholder="Ex: 175"
                    value={formData.altura}
                    onChange={handleInputChange}
                    className="input-wellness"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="idade" className="font-semibold text-sm font-semibold">
                    Idade (anos) *
                  </Label>
                  <Input
                    id="idade"
                    name="idade"
                    type="number"
                    step="1"
                    placeholder="Ex: 30"
                    value={formData.idade}
                    onChange={handleInputChange}
                    className="input-wellness"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sexo" className="font-semibold text-sm">
                    Sexo *
                  </Label>
                  <select
                    id="sexo"
                    name="sexo"
                    value={formData.sexo}
                    onChange={handleInputChange}
                    className="input-wellness w-full"
                  >
                    <option value="masculino">Masculino</option>
                    <option value="feminino">Feminino</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="refeicoesDiarias" className="font-semibold text-sm">
                    Refeições Diárias *
                  </Label>
                  <select
                    id="refeicoesDiarias"
                    name="refeicoesDiarias"
                    value={formData.refeicoesDiarias}
                    onChange={handleInputChange}
                    className="input-wellness w-full"
                  >
                    <option value="3">3 Refeições</option>
                    <option value="4">4 Refeições</option>
                    <option value="5">5 Refeições</option>
                    <option value="6">6 Refeições</option>
                  </select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="preferenciaDietetica" className="font-semibold text-sm">
                    Preferência Dietética
                  </Label>
                  <select
                    id="preferenciaDietetica"
                    name="preferenciaDietetica"
                    value={formData.preferenciaDietetica}
                    onChange={handleInputChange}
                    className="input-wellness w-full"
                  >
                    <option value="normal">Normal</option>
                    <option value="vegetariano">Vegetariano</option>
                    <option value="vegano">Vegano</option>
                    <option value="semGluten">Sem Glúten</option>
                    <option value="lowCarb">Low-Carb</option>
                  </select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="estiloAlimentar" className="font-semibold text-sm">
                    Estilo Alimentar
                  </Label>
                  <select
                    id="estiloAlimentar"
                    name="estiloAlimentar"
                    value={formData.estiloAlimentar}
                    onChange={handleInputChange}
                    className="input-wellness w-full"
                  >
                    <option value="tradicional">Tradicional Brasileiro</option>
                    <option value="baixoCarbo">Baixo Carboidrato</option>
                    <option value="altaProteina">Alta Proteína</option>
                    <option value="vegetariano">Vegetariano</option>
                    <option value="figado">Foco em Gordura no Fígado</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-8 md:col-span-3 w-full">
                <Button
                  onClick={calculateMacros}
                  disabled={isCalculating}
                  className="btn-wellness flex-1"
                >
                  {isCalculating ? 'Calculando...' : 'Calcular Macronutrientes'}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground md:col-span-3">
                * Campos obrigatórios | Preferência dietética adapta o cardápio automaticamente
              </p>
            </Card>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results" className="space-y-6">
            {results ? (
              <>
                <ProgressBar
                  pesoAtual={parseFloat(formData.pesoAtual)}
                  pesoIdeal={parseFloat(formData.pesoIdeal)}
                />
                <ProgressSimulator
                  pesoAtual={parseFloat(formData.pesoAtual)}
                  pesoIdeal={parseFloat(formData.pesoIdeal)}
                  calorias={results.calorias}
                />
                <ResultsDisplay 
                  results={results}
                  pesoAtual={parseFloat(formData.pesoAtual)}
                  altura={parseFloat(formData.altura)}
                />
                <ChartsDisplay results={results} />
                <ExerciseRecommendations
                  pesoAtual={parseFloat(formData.pesoAtual)}
                  pesoIdeal={parseFloat(formData.pesoIdeal)}
                  idade={parseInt(formData.idade)}
                  calorias={results.calorias}
                  deficitCaloricoPercentual={(parseFloat(formData.pesoAtual) - parseFloat(formData.pesoIdeal)) / parseFloat(formData.pesoAtual) * 100}
                  sexo={formData.sexo as 'masculino' | 'feminino'}
                />

                <div className="flex gap-3 flex-wrap">
                  <Button
                    onClick={handleExportPDF}
                    variant="outline"
                    className="gap-2 rounded-full"
                  >
                    <Download className="w-4 h-4" />
                    Exportar PDF
                  </Button>
                  <Button
                    onClick={handlePrint}
                    variant="outline"
                    className="gap-2 rounded-full"
                  >
                    <Printer className="w-4 h-4" />
                    Imprimir
                  </Button>
                </div>
              </>
            ) : (
              <Card className="wellness-card flex items-center justify-center min-h-96">
                <div className="text-center">
                  <p className="text-muted-foreground mb-4">Nenhum cálculo realizado ainda</p>
                  <p className="text-sm text-muted-foreground">
                    Preencha os dados pessoais e clique em "Calcular Macronutrientes"
                  </p>
                </div>
              </Card>
            )}
          </TabsContent>

          {/* Meal Plan Tab */}
          <TabsContent value="cardapio" className="space-y-6">
            {mealPlan ? (
              <>
                <MealPlanGenerator
                  calorias={mealPlan.calorias}
                  proteina={mealPlan.proteina}
                  carboidratos={mealPlan.carboidratos}
                  gordura={mealPlan.gordura}
                  fibras={mealPlan.fibras}
                  refeicoesDiarias={mealPlan.refeicoesDiarias}
                  estiloAlimentar={mealPlan.estiloAlimentar}
                />
                <MealPlanDisplay mealPlan={mealPlan} />
              </>
            ) : (
              <Card className="wellness-card flex items-center justify-center min-h-96">
                <div className="text-center">
                  <p className="text-muted-foreground mb-4">Cardápio não disponível</p>
                  <p className="text-sm text-muted-foreground">
                    Realize um cálculo primeiro para gerar o cardápio automático
                  </p>
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8 bg-card/50">
        <div className="container text-center text-sm text-muted-foreground">
          <p>MacroCalc © 2026 - Seu guia nutricional personalizado</p>
        </div>
      </footer>
    </div>
  );
}
