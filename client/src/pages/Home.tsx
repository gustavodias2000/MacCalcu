import { useState } from 'react';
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
import { useCalculationHistory } from '@/hooks/useCalculationHistory';
import CalculationHistory from '@/components/CalculationHistory';
import { toast } from 'sonner';
import {
  calculateMacros,
  ACTIVITY_LABELS,
  type CalculationResults,
  type NivelAtividade,
  type Sexo,
} from '@/lib/macroCalculations';
import type { MealPlanData } from '@/lib/mealPlanTypes';

/**
 * HOME PAGE - Calculadora de Emagrecimento e Macronutrientes
 * Design: Wellness Organic Modern
 * - Paleta: Verde-menta, coral-suave, bege-creme
 * - Tipografia: Playfair Display (títulos), Nunito (corpo)
 * - Animações: Suaves e fluidas
 */

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({
    pesoAtual: '',
    pesoIdeal: '',
    altura: '',
    idade: '',
    sexo: 'masculino',
    nivelAtividade: 'moderado',
    refeicoesDiarias: '5',
    preferenciaDietetica: 'normal',
    estiloAlimentar: 'tradicional',
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [mealPlan, setMealPlan] = useState<MealPlanData | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [activeTab, setActiveTab] = useState('calculator');
  const { generatePDF } = usePDFExport();
  const { addToHistory } = useCalculationHistory();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCalculateMacros = async () => {
    try {
      setIsCalculating(true);

      // Validação
      if (!formData.pesoAtual || !formData.pesoIdeal || !formData.altura || !formData.idade) {
        toast.error('Por favor, preencha todos os campos obrigatórios');
        return;
      }

      const pesoAtual = parseFloat(formData.pesoAtual);
      const pesoIdeal = parseFloat(formData.pesoIdeal);
      const altura = parseFloat(formData.altura);
      const idade = parseFloat(formData.idade);

      if (pesoAtual <= 0 || pesoIdeal <= 0 || altura <= 0 || idade <= 0) {
        toast.error('Os valores devem ser maiores que zero');
        return;
      }

      // Cálculo de calorias e macronutrientes via TMB (Mifflin-St Jeor) + fator de atividade
      const newResults: CalculationResults = calculateMacros({
        pesoAtual,
        pesoIdeal,
        altura,
        idade,
        sexo: formData.sexo as Sexo,
        nivelAtividade: formData.nivelAtividade as NivelAtividade,
      });

      setResults(newResults);

      addToHistory({
        pesoAtual: parseFloat(formData.pesoAtual),
        pesoIdeal: parseFloat(formData.pesoIdeal),
        altura: parseFloat(formData.altura),
        idade: parseFloat(formData.idade),
        sexo: formData.sexo,
        imc: newResults.imcAtual,
        classificacaoIMC: newResults.classificacaoIMC,
        calorias: newResults.calorias,
        proteina: newResults.proteina,
        gordura: newResults.gordura,
        carboidratos: newResults.carboidratos,
        fibras: newResults.fibras,
        preferenciaDietetica: formData.preferenciaDietetica,
        estiloAlimentar: formData.estiloAlimentar,
      });

      generateMealPlan(newResults);

      setActiveTab('results');

      toast.success('Cálculos realizados com sucesso!');
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      toast.error('Erro ao calcular macronutrientes');
      console.error(error);
    } finally {
      setIsCalculating(false);
    }
  };

  const generateMealPlan = (calculatedResults: CalculationResults) => {
    const mealPlanData = {
      calorias: calculatedResults.calorias,
      proteina: calculatedResults.proteina,
      carboidratos: calculatedResults.carboidratos,
      gordura: calculatedResults.gordura,
      fibras: calculatedResults.fibras,
      refeicoesDiarias: parseInt(formData.refeicoesDiarias),
      estiloAlimentar: formData.estiloAlimentar,
      preferenciaDietetica: formData.preferenciaDietetica,
    };
    setMealPlan(mealPlanData);
  };

  const handleExportPDF = async () => {
    if (!results) {
      toast.error('Nenhum resultado para exportar');
      return;
    }

    try {
      await generatePDF(
        {
          pesoAtual: formData.pesoAtual,
          pesoIdeal: formData.pesoIdeal,
          altura: formData.altura,
          idade: formData.idade,
          sexo: formData.sexo,
        },
        results,
        mealPlan
      );
      toast.success('PDF exportado com sucesso!');
    } catch (error) {
      toast.error('Erro ao exportar PDF');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
              🥗
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">MacroCalc</h1>
              <p className="text-xs text-muted-foreground">Seu guia nutricional</p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>
        </div>
      </header>

      <main className="flex-1 container py-8 md:py-12">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Seu Plano Nutricional Personalizado
            </h2>
            <p className="text-white/90 text-sm md:text-base max-w-md">
              Calcule suas calorias e macronutrientes de forma precisa e receba um cardápio automático
            </p>
          </div>
        </section>

        {/* Tabs Layout */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-secondary rounded-full p-1">
            <TabsTrigger value="calculator" className="rounded-full">
              Calculadora
            </TabsTrigger>
            <TabsTrigger value="results" className="rounded-full">
              Resultados
            </TabsTrigger>
            <TabsTrigger value="cardapio" className="rounded-full">
              Cardápio
            </TabsTrigger>
            <TabsTrigger value="historico" className="rounded-full">
              Histórico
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
                  <Label htmlFor="pesoIdeal" className="font-semibold text-sm">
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
                  <Label htmlFor="altura" className="font-semibold text-sm">
                    Altura (cm) *
                  </Label>
                  <Input
                    id="altura"
                    name="altura"
                    type="number"
                    step="1"
                    placeholder="Ex: 175"
                    value={formData.altura}
                    onChange={handleInputChange}
                    className="input-wellness"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="idade" className="font-semibold text-sm">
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
                  <Label htmlFor="nivelAtividade" className="font-semibold text-sm">
                    Nível de Atividade Física *
                  </Label>
                  <select
                    id="nivelAtividade"
                    name="nivelAtividade"
                    value={formData.nivelAtividade}
                    onChange={handleInputChange}
                    className="input-wellness w-full"
                  >
                    {Object.entries(ACTIVITY_LABELS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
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

                <div className="space-y-2">
                  <Label htmlFor="preferenciaDietetica" className="font-semibold text-sm">
                    Preferência Dietética *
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
                    <option value="semgluten">Sem Glúten</option>
                    <option value="lowcarb">Low-Carb</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estiloAlimentar" className="font-semibold text-sm">
                    Estilo Alimentar *
                  </Label>
                  <select
                    id="estiloAlimentar"
                    name="estiloAlimentar"
                    value={formData.estiloAlimentar}
                    onChange={handleInputChange}
                    className="input-wellness w-full"
                  >
                    <option value="tradicional">Tradicional Brasileiro</option>
                    <option value="lowcarb">Baixo Carboidrato</option>
                    <option value="altoprotein">Alta Proteína</option>
                    <option value="vegetariano">Vegetariano</option>
                    <option value="figado">Foco em Gordura no Fígado</option>
                  </select>
                  {formData.estiloAlimentar === 'figado' && (
                    <p className="text-xs text-muted-foreground">
                      Esteatose hepática é uma condição médica. Este cardápio é apenas uma
                      sugestão geral de alimentação — consulte um médico ou nutricionista
                      antes de seguir qualquer plano voltado a essa condição.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-3 mt-8 md:col-span-3 w-full">
                <Button
                  onClick={handleCalculateMacros}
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
                    className="btn-wellness"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Exportar PDF
                  </Button>
                  <Button
                    onClick={() => window.print()}
                    variant="outline"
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

          {/* History Tab */}
          <TabsContent value="historico" className="space-y-6">
            <CalculationHistory
              onSelectHistory={(item) => {
                setFormData(prev => ({
                  ...prev,
                  pesoAtual: item.pesoAtual.toString(),
                  pesoIdeal: item.pesoIdeal.toString(),
                  altura: item.altura.toString(),
                  idade: item.idade.toString(),
                  sexo: item.sexo,
                  preferenciaDietetica: item.preferenciaDietetica,
                  estiloAlimentar: item.estiloAlimentar,
                }));
                setActiveTab('results');
                toast.info('Cálculo carregado do histórico');
              }}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8 bg-card/50">
        <div className="container text-center text-sm text-muted-foreground space-y-2">
          <p>MacroCalc © 2026 - Seu guia nutricional personalizado</p>
          <p className="text-xs max-w-2xl mx-auto">
            Os valores calculados são estimativas de referência com finalidade educativa e não
            substituem a avaliação de um médico, nutricionista ou educador físico.
          </p>
        </div>
      </footer>
    </div>
  );
}
