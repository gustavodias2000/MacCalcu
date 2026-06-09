import React from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Activity, Zap, Heart, TrendingDown } from 'lucide-react';

/**
 * EXERCISE RECOMMENDATIONS COMPONENT
 * Design: Wellness Organic Modern
 * Recomendações de exercícios personalizadas baseadas em peso, objetivo, idade e déficit calórico
 */

interface ExerciseRecommendationsProps {
  pesoAtual: number;
  pesoIdeal: number;
  idade: number;
  calorias: number;
  deficitCaloricoPercentual: number;
  sexo: 'masculino' | 'feminino';
}

interface Exercicio {
  nome: string;
  duracao: number;
  calorias: number;
  intensidade: 'baixa' | 'media' | 'alta';
  descricao: string;
  beneficios: string[];
  frequencia: string;
  dica: string;
}

interface CategoriaExercicio {
  nome: string;
  icone: React.ReactNode;
  descricao: string;
  exercicios: Exercicio[];
}

// Banco de dados de exercícios por categoria
const exerciciosPorCategoria: CategoriaExercicio[] = [
  {
    nome: 'Cardio',
    icone: <Heart className="w-6 h-6" />,
    descricao: 'Exercícios aeróbicos para queimar calorias e melhorar resistência',
    exercicios: [
      {
        nome: 'Corrida',
        duracao: 30,
        calorias: 300,
        intensidade: 'alta',
        descricao: 'Corrida em ritmo moderado',
        beneficios: ['Queima de calorias', 'Melhora cardiovascular', 'Resistência'],
        frequencia: '3-4x por semana',
        dica: 'Comece com ritmo confortável e aumente gradualmente',
      },
      {
        nome: 'Caminhada Rápida',
        duracao: 45,
        calorias: 200,
        intensidade: 'media',
        descricao: 'Caminhada em ritmo acelerado',
        beneficios: ['Queima de calorias', 'Baixo impacto', 'Fácil de fazer'],
        frequencia: '5-6x por semana',
        dica: 'Mantenha postura ereta e braços em movimento',
      },
      {
        nome: 'Ciclismo',
        duracao: 40,
        calorias: 280,
        intensidade: 'media',
        descricao: 'Pedalada em ritmo constante',
        beneficios: ['Queima de calorias', 'Fortalece pernas', 'Baixo impacto'],
        frequencia: '3-4x por semana',
        dica: 'Ajuste a altura do selim para máximo conforto',
      },
      {
        nome: 'Natação',
        duracao: 30,
        calorias: 250,
        intensidade: 'media',
        descricao: 'Nado em ritmo moderado',
        beneficios: ['Queima de calorias', 'Trabalha todo corpo', 'Baixo impacto'],
        frequencia: '3-4x por semana',
        dica: 'Alterne entre diferentes estilos de nado',
      },
      {
        nome: 'Pular Corda',
        duracao: 20,
        calorias: 200,
        intensidade: 'alta',
        descricao: 'Pular corda em ritmo constante',
        beneficios: ['Queima de calorias', 'Coordenação', 'Fortalece panturrilhas'],
        frequencia: '3-4x por semana',
        dica: 'Comece com séries de 1-2 minutos',
      },
      {
        nome: 'Elíptico',
        duracao: 35,
        calorias: 220,
        intensidade: 'media',
        descricao: 'Exercício no elíptico em ritmo constante',
        beneficios: ['Queima de calorias', 'Baixo impacto', 'Fácil de controlar'],
        frequencia: '4-5x por semana',
        dica: 'Mantenha postura ereta durante todo o exercício',
      },
    ],
  },
  {
    nome: 'Musculação',
    icone: <Zap className="w-6 h-6" />,
    descricao: 'Exercícios de força para ganhar massa muscular e acelerar metabolismo',
    exercicios: [
      {
        nome: 'Supino',
        duracao: 60,
        calorias: 150,
        intensidade: 'alta',
        descricao: 'Exercício para peito com barra ou halteres',
        beneficios: ['Fortalece peito', 'Ombros e tríceps', 'Aumenta metabolismo'],
        frequencia: '2-3x por semana',
        dica: 'Mantenha os pés apoiados e controle a descida',
      },
      {
        nome: 'Agachamento',
        duracao: 60,
        calorias: 180,
        intensidade: 'alta',
        descricao: 'Exercício para pernas com barra ou halteres',
        beneficios: ['Fortalece pernas', 'Glúteos', 'Aumenta metabolismo'],
        frequencia: '2-3x por semana',
        dica: 'Desça até que as coxas fiquem paralelas ao chão',
      },
      {
        nome: 'Rosca Direta',
        duracao: 45,
        calorias: 100,
        intensidade: 'media',
        descricao: 'Exercício para bíceps com halteres',
        beneficios: ['Fortalece bíceps', 'Aumenta metabolismo', 'Definição'],
        frequencia: '2x por semana',
        dica: 'Mantenha cotovelos fixos ao corpo',
      },
      {
        nome: 'Leg Press',
        duracao: 50,
        calorias: 170,
        intensidade: 'alta',
        descricao: 'Exercício para pernas na máquina',
        beneficios: ['Fortalece pernas', 'Seguro para coluna', 'Aumenta metabolismo'],
        frequencia: '2-3x por semana',
        dica: 'Não estenda completamente os joelhos',
      },
      {
        nome: 'Crucifixo',
        duracao: 40,
        calorias: 120,
        intensidade: 'media',
        descricao: 'Exercício para peito com halteres',
        beneficios: ['Fortalece peito', 'Alongamento', 'Definição'],
        frequencia: '2x por semana',
        dica: 'Mantenha um leve arco nos cotovelos',
      },
      {
        nome: 'Rosca Tríceps',
        duracao: 40,
        calorias: 100,
        intensidade: 'media',
        descricao: 'Exercício para tríceps com halteres',
        beneficios: ['Fortalece tríceps', 'Aumenta metabolismo', 'Definição'],
        frequencia: '2x por semana',
        dica: 'Mantenha cotovelos perto do corpo',
      },
    ],
  },
  {
    nome: 'HIIT',
    icone: <TrendingDown className="w-6 h-6" />,
    descricao: 'Treino intervalado de alta intensidade para máxima queima de calorias',
    exercicios: [
      {
        nome: 'Burpees',
        duracao: 20,
        calorias: 240,
        intensidade: 'alta',
        descricao: '20 segundos intenso + 10 segundos repouso (8 séries)',
        beneficios: ['Queima de calorias', 'Trabalha todo corpo', 'Melhora resistência'],
        frequencia: '2-3x por semana',
        dica: 'Faça pausas entre séries se necessário',
      },
      {
        nome: 'Mountain Climbers',
        duracao: 20,
        calorias: 200,
        intensidade: 'alta',
        descricao: '20 segundos intenso + 10 segundos repouso (8 séries)',
        beneficios: ['Queima de calorias', 'Cardio', 'Abdômen'],
        frequencia: '2-3x por semana',
        dica: 'Mantenha o core contraído durante todo exercício',
      },
      {
        nome: 'Jumping Jacks',
        duracao: 20,
        calorias: 180,
        intensidade: 'alta',
        descricao: '20 segundos intenso + 10 segundos repouso (8 séries)',
        beneficios: ['Queima de calorias', 'Cardio', 'Coordenação'],
        frequencia: '2-3x por semana',
        dica: 'Mantenha ritmo constante durante os 20 segundos',
      },
      {
        nome: 'Agachamento com Salto',
        duracao: 20,
        calorias: 220,
        intensidade: 'alta',
        descricao: '20 segundos intenso + 10 segundos repouso (8 séries)',
        beneficios: ['Queima de calorias', 'Pernas', 'Explosividade'],
        frequencia: '2-3x por semana',
        dica: 'Caia em agachamento profundo antes de saltar',
      },
      {
        nome: 'Corrida no Lugar',
        duracao: 20,
        calorias: 160,
        intensidade: 'alta',
        descricao: '20 segundos intenso + 10 segundos repouso (8 séries)',
        beneficios: ['Queima de calorias', 'Cardio', 'Fácil de fazer'],
        frequencia: '3-4x por semana',
        dica: 'Levante os joelhos o máximo possível',
      },
      {
        nome: 'Flexão Explosiva',
        duracao: 20,
        calorias: 190,
        intensidade: 'alta',
        descricao: '20 segundos intenso + 10 segundos repouso (8 séries)',
        beneficios: ['Queima de calorias', 'Peito e tríceps', 'Explosividade'],
        frequencia: '2-3x por semana',
        dica: 'Faça uma flexão normal e suba com força',
      },
    ],
  },
  {
    nome: 'Flexibilidade',
    icone: <Activity className="w-6 h-6" />,
    descricao: 'Exercícios de alongamento e mobilidade para recuperação e prevenção de lesões',
    exercicios: [
      {
        nome: 'Yoga',
        duracao: 45,
        calorias: 120,
        intensidade: 'baixa',
        descricao: 'Sessão de yoga para flexibilidade e relaxamento',
        beneficios: ['Flexibilidade', 'Relaxamento', 'Equilíbrio'],
        frequencia: '3-4x por semana',
        dica: 'Não force os alongamentos, respeite seus limites',
      },
      {
        nome: 'Pilates',
        duracao: 50,
        calorias: 140,
        intensidade: 'media',
        descricao: 'Exercícios de pilates para core e flexibilidade',
        beneficios: ['Fortalece core', 'Flexibilidade', 'Postura'],
        frequencia: '2-3x por semana',
        dica: 'Foque na respiração durante os exercícios',
      },
      {
        nome: 'Alongamento Estático',
        duracao: 20,
        calorias: 30,
        intensidade: 'baixa',
        descricao: 'Alongamento de todos os grupos musculares',
        beneficios: ['Flexibilidade', 'Recuperação', 'Relaxamento'],
        frequencia: 'Diariamente',
        dica: 'Mantenha cada alongamento por 30 segundos',
      },
      {
        nome: 'Tai Chi',
        duracao: 40,
        calorias: 100,
        intensidade: 'baixa',
        descricao: 'Exercício chinês para equilíbrio e relaxamento',
        beneficios: ['Equilíbrio', 'Relaxamento', 'Flexibilidade'],
        frequencia: '2-3x por semana',
        dica: 'Movimentos lentos e controlados',
      },
      {
        nome: 'Foam Rolling',
        duracao: 15,
        calorias: 20,
        intensidade: 'baixa',
        descricao: 'Massagem com rolo de espuma para recuperação',
        beneficios: ['Recuperação', 'Flexibilidade', 'Reduz dor'],
        frequencia: '3-4x por semana',
        dica: 'Não role diretamente sobre articulações',
      },
      {
        nome: 'Meditação',
        duracao: 20,
        calorias: 10,
        intensidade: 'baixa',
        descricao: 'Meditação para relaxamento e bem-estar',
        beneficios: ['Relaxamento', 'Reduz estresse', 'Bem-estar mental'],
        frequencia: 'Diariamente',
        dica: 'Encontre um local tranquilo e confortável',
      },
    ],
  },
];

export default function ExerciseRecommendations({
  pesoAtual,
  pesoIdeal,
  idade,
  calorias,
  deficitCaloricoPercentual,
  sexo,
}: ExerciseRecommendationsProps) {
  const [filtroIntensidade, setFiltroIntensidade] = React.useState<'leve' | 'medio' | 'hard' | 'auto'>('auto');

  // Calcular peso a perder
  const pesoPorPerder = pesoAtual - pesoIdeal;
  const percentualPerder = (pesoPorPerder / pesoAtual) * 100;

  // Determinar intensidade recomendada baseada no déficit calórico, idade e peso
  const getIntensidadeRecomendada = () => {
    // Se o usuário selecionou uma intensidade específica, usar essa
    if (filtroIntensidade !== 'auto') {
      if (filtroIntensidade === 'leve') return 'baixa';
      if (filtroIntensidade === 'medio') return 'media';
      if (filtroIntensidade === 'hard') return 'alta';
    }

    // Lógica automática: considerar idade, peso e déficit calórico
    let intensidade = 'media';

    // Ajustar por idade
    if (idade > 50) {
      intensidade = 'baixa'; // Pessoas mais velhas: intensidade menor
    } else if (idade < 25) {
      intensidade = 'alta'; // Pessoas mais jovens: podem fazer mais intenso
    }

    // Ajustar por peso
    if (pesoAtual > 100) {
      // Pessoas com peso alto: começar com intensidade menor
      if (intensidade === 'alta') intensidade = 'media';
      if (intensidade === 'media') intensidade = 'baixa';
    }

    // Ajustar por déficit calórico
    if (deficitCaloricoPercentual >= 25) {
      // Déficit alto: pode fazer mais intenso
      if (intensidade === 'baixa') intensidade = 'media';
      if (intensidade === 'media') intensidade = 'alta';
    } else if (deficitCaloricoPercentual < 10) {
      // Déficit baixo: manter ou reduzir
      if (intensidade === 'alta') intensidade = 'media';
    }

    return intensidade;
  };

  const intensidadeRecomendada = getIntensidadeRecomendada();

  // Filtrar exercícios por intensidade
  const getExerciciosRecomendados = () => {
    const recomendacoes: CategoriaExercicio[] = [];

    if (intensidadeRecomendada === 'alta') {
      // Priorizar HIIT e Cardio
      recomendacoes.push(exerciciosPorCategoria[2]); // HIIT
      recomendacoes.push(exerciciosPorCategoria[0]); // Cardio
      recomendacoes.push(exerciciosPorCategoria[3]); // Flexibilidade
    } else if (intensidadeRecomendada === 'media') {
      // Combinar Cardio e Musculação
      recomendacoes.push(exerciciosPorCategoria[0]); // Cardio
      recomendacoes.push(exerciciosPorCategoria[1]); // Musculação
      recomendacoes.push(exerciciosPorCategoria[3]); // Flexibilidade
    } else {
      // Focar em Musculação e Flexibilidade
      recomendacoes.push(exerciciosPorCategoria[1]); // Musculação
      recomendacoes.push(exerciciosPorCategoria[3]); // Flexibilidade
      recomendacoes.push(exerciciosPorCategoria[0]); // Cardio leve
    }

    return recomendacoes;
  };

  const exerciciosRecomendados = getExerciciosRecomendados();

  // Calcular calorias queimadas por semana
  const calcularCaloriasQueimadas = () => {
    let totalSemanal = 0;
    exerciciosRecomendados.forEach((categoria) => {
      categoria.exercicios.forEach((exercicio) => {
        if (exercicio.intensidade === intensidadeRecomendada || intensidadeRecomendada === 'media') {
          const frequencia = parseInt(exercicio.frequencia.split('-')[0]) || 2;
          totalSemanal += exercicio.calorias * frequencia;
        }
      });
    });
    return Math.round(totalSemanal);
  };

  const caloriasQueimadas = calcularCaloriasQueimadas();

  const getIntensidadeLabel = () => {
    if (intensidadeRecomendada === 'alta') return 'Alta Intensidade (Hard)';
    if (intensidadeRecomendada === 'media') return 'Intensidade Moderada (Médio)';
    return 'Baixa Intensidade (Leve)';
  };

  const getIntensidadeDescricao = () => {
    if (intensidadeRecomendada === 'alta') {
      return 'Seu perfil recomenda treino intenso com HIIT e cardio para máxima queima de calorias.';
    }
    if (intensidadeRecomendada === 'media') {
      return 'Seu perfil recomenda combinar cardio com musculação para resultados equilibrados.';
    }
    return 'Seu perfil recomenda focar em musculação para preservar massa muscular.';
  };

  return (
    <div className="space-y-6">
      {/* Resumo */}
      <Card className="wellness-card bg-gradient-to-r from-primary/10 to-orange-500/10 border-primary/50">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Peso a Perder</p>
            <p className="text-2xl font-bold text-foreground mt-2">{pesoPorPerder.toFixed(1)} kg</p>
            <p className="text-xs text-muted-foreground mt-1">{percentualPerder.toFixed(1)}% do peso atual</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Déficit Calórico</p>
            <p className="text-2xl font-bold text-orange-500 mt-2">{deficitCaloricoPercentual.toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground mt-1">do gasto calórico</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Calorias Diárias</p>
            <p className="text-2xl font-bold text-primary mt-2">{Math.round(calorias)} kcal</p>
            <p className="text-xs text-muted-foreground mt-1">para emagrecimento</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Queima Semanal</p>
            <p className="text-2xl font-bold text-green-600 mt-2">{caloriasQueimadas} kcal</p>
            <p className="text-xs text-muted-foreground mt-1">com exercícios</p>
          </div>
        </div>

        {/* Filtro de Intensidade */}
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-foreground mb-3">Escolha o Nível de Intensidade:</p>
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => setFiltroIntensidade('auto')}
                variant={filtroIntensidade === 'auto' ? 'default' : 'outline'}
                className="rounded-full"
              >
                🤖 Automático
              </Button>
              <Button
                onClick={() => setFiltroIntensidade('leve')}
                variant={filtroIntensidade === 'leve' ? 'default' : 'outline'}
                className="rounded-full bg-green-100 text-green-700 hover:bg-green-200 border-green-300"
              >
                🟢 Leve
              </Button>
              <Button
                onClick={() => setFiltroIntensidade('medio')}
                variant={filtroIntensidade === 'medio' ? 'default' : 'outline'}
                className="rounded-full bg-orange-100 text-orange-700 hover:bg-orange-200 border-orange-300"
              >
                🟡 Médio
              </Button>
              <Button
                onClick={() => setFiltroIntensidade('hard')}
                variant={filtroIntensidade === 'hard' ? 'default' : 'outline'}
                className="rounded-full bg-red-100 text-red-700 hover:bg-red-200 border-red-300"
              >
                🔴 Hard
              </Button>
            </div>
          </div>

          {/* Recomendação */}
          <div className="p-4 bg-secondary rounded-lg border border-border">
            <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              {getIntensidadeLabel()}
            </h3>
            <p className="text-sm text-foreground">{getIntensidadeDescricao()}</p>
            <p className="text-xs text-muted-foreground mt-2">
              👤 Idade: {idade} anos | 📊 Peso: {pesoAtual.toFixed(1)} kg
            </p>
          </div>
        </div>
      </Card>

      {/* Exercícios por Categoria */}
      <Tabs defaultValue="0" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {exerciciosRecomendados.map((categoria, idx) => (
            <TabsTrigger key={idx} value={idx.toString()} className="flex items-center gap-2">
              {categoria.icone}
              <span className="hidden sm:inline">{categoria.nome}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {exerciciosRecomendados.map((categoria, idx) => (
          <TabsContent key={idx} value={idx.toString()} className="space-y-4 mt-6">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">{categoria.nome}</h3>
              <p className="text-sm text-muted-foreground mb-4">{categoria.descricao}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categoria.exercicios.map((exercicio, exIdx) => (
                <Card key={exIdx} className="p-4 bg-secondary border-border hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-foreground">{exercicio.nome}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{exercicio.descricao}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        exercicio.intensidade === 'alta'
                          ? 'bg-red-100 text-red-700'
                          : exercicio.intensidade === 'media'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {exercicio.intensidade === 'alta' ? 'Alta' : exercicio.intensidade === 'media' ? 'Média' : 'Baixa'}
                    </span>
                  </div>

                  {/* Info Cards */}
                  <div className="grid grid-cols-3 gap-2 mb-4 text-center text-xs">
                    <div className="p-2 bg-background rounded">
                      <p className="text-muted-foreground">Duração</p>
                      <p className="font-bold text-foreground">{exercicio.duracao}min</p>
                    </div>
                    <div className="p-2 bg-background rounded">
                      <p className="text-muted-foreground">Calorias</p>
                      <p className="font-bold text-orange-500">{exercicio.calorias} kcal</p>
                    </div>
                    <div className="p-2 bg-background rounded">
                      <p className="text-muted-foreground">Frequência</p>
                      <p className="font-bold text-primary">{exercicio.frequencia}</p>
                    </div>
                  </div>

                  {/* Benefícios */}
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Benefícios:</p>
                    <ul className="text-xs text-foreground space-y-1">
                      {exercicio.beneficios.map((beneficio, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-primary" />
                          {beneficio}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Dica */}
                  <div className="p-2 bg-primary/10 rounded border border-primary/20">
                    <p className="text-xs text-foreground">
                      <span className="font-semibold">💡 Dica:</span> {exercicio.dica}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Dicas Gerais */}
      <Card className="wellness-card bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
        <h3 className="text-lg font-bold mb-4 text-foreground flex items-center gap-2">
          <Heart className="w-5 h-5 text-green-600" />
          💪 Dicas Importantes para Treino
        </h3>
        <ul className="space-y-2 text-sm text-foreground">
          <li>✓ Comece devagar e aumente a intensidade gradualmente</li>
          <li>✓ Beba bastante água antes, durante e após os exercícios</li>
          <li>✓ Faça aquecimento de 5-10 minutos antes de treinar</li>
          <li>✓ Descanse pelo menos um dia por semana</li>
          <li>✓ Combine exercícios com boa alimentação para melhores resultados</li>
          <li>✓ Consulte um profissional de educação física antes de começar</li>
          <li>✓ Durma bem (7-8 horas) para recuperação muscular</li>
          <li>✓ Acompanhe seu progresso e ajuste conforme necessário</li>
        </ul>
      </Card>
    </div>
  );
}
