import { Card } from '@/components/ui/card';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

/**
 * CHARTS DISPLAY COMPONENT
 * Design: Wellness Organic Modern
 * Exibe gráficos interativos com Recharts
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

interface ChartsDisplayProps {
  results: CalculationResults;
}

export default function ChartsDisplay({ results }: ChartsDisplayProps) {
  // Dados para gráfico de pizza (distribuição de macros)
  const macroDistributionData = [
    {
      name: 'Proteína',
      value: Math.round(results.proteina * 4),
      percentage: ((results.proteina * 4) / results.calorias * 100).toFixed(1),
    },
    {
      name: 'Carboidratos',
      value: Math.round(results.carboidratos * 4),
      percentage: ((results.carboidratos * 4) / results.calorias * 100).toFixed(1),
    },
    {
      name: 'Gordura',
      value: Math.round(results.gordura * 9),
      percentage: ((results.gordura * 9) / results.calorias * 100).toFixed(1),
    },
  ];

  // Dados para gráfico de barras (quantidade em gramas)
  const macroGramsData = [
    {
      name: 'Proteína',
      valor: Math.round(results.proteina * 10) / 10,
      fill: '#ec4899',
    },
    {
      name: 'Carboidratos',
      valor: Math.round(results.carboidratos * 10) / 10,
      fill: '#f59e0b',
    },
    {
      name: 'Gordura',
      valor: Math.round(results.gordura * 10) / 10,
      fill: '#f97316',
    },
    {
      name: 'Fibras',
      valor: Math.round(results.fibras * 10) / 10,
      fill: '#10b981',
    },
  ];

  const COLORS = ['#ec4899', '#f59e0b', '#f97316'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Gráfico de Pizza - Distribuição de Calorias */}
      <Card className="wellness-card flex flex-col items-center justify-center min-h-96">
        <h3 className="text-lg font-bold mb-6 text-foreground w-full">
          Distribuição de Calorias
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={macroDistributionData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percentage }) => `${name} ${percentage}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {COLORS.map((color, index) => (
                <Cell key={`cell-${index}`} fill={color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => `${value} kcal`}
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '8px',
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* Gráfico de Barras - Quantidade em Gramas */}
      <Card className="wellness-card flex flex-col items-center justify-center min-h-96">
        <h3 className="text-lg font-bold mb-6 text-foreground w-full">
          Macronutrientes (gramas)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={macroGramsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip
              formatter={(value) => `${value}g`}
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="valor" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Tabela de Resumo */}
      <Card className="wellness-card lg:col-span-2">
        <h3 className="text-lg font-bold mb-6 text-foreground">Resumo Nutricional</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold font-semibold text-muted-foreground">
                  Nutriente
                </th>
                <th className="text-right py-3 px-4 font-semibold font-semibold text-muted-foreground">
                  Quantidade
                </th>
                <th className="text-right py-3 px-4 font-semibold font-semibold text-muted-foreground">
                  Calorias
                </th>
                <th className="text-right py-3 px-4 font-semibold font-semibold text-muted-foreground">
                  % do Total
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border hover:bg-secondary/50 transition-colors">
                <td className="py-3 px-4 font-medium">Proteína</td>
                <td className="text-right py-3 px-4">{results.proteina.toFixed(1)}g</td>
                <td className="text-right py-3 px-4">{Math.round(results.proteina * 4)} kcal</td>
                <td className="text-right py-3 px-4">
                  {((results.proteina * 4) / results.calorias * 100).toFixed(1)}%
                </td>
              </tr>
              <tr className="border-b border-border hover:bg-secondary/50 transition-colors">
                <td className="py-3 px-4 font-medium">Carboidratos</td>
                <td className="text-right py-3 px-4">{results.carboidratos.toFixed(1)}g</td>
                <td className="text-right py-3 px-4">{Math.round(results.carboidratos * 4)} kcal</td>
                <td className="text-right py-3 px-4">
                  {((results.carboidratos * 4) / results.calorias * 100).toFixed(1)}%
                </td>
              </tr>
              <tr className="border-b border-border hover:bg-secondary/50 transition-colors">
                <td className="py-3 px-4 font-medium">Gordura</td>
                <td className="text-right py-3 px-4">{results.gordura.toFixed(1)}g</td>
                <td className="text-right py-3 px-4">{Math.round(results.gordura * 9)} kcal</td>
                <td className="text-right py-3 px-4">
                  {((results.gordura * 9) / results.calorias * 100).toFixed(1)}%
                </td>
              </tr>
              <tr className="hover:bg-secondary/50 transition-colors">
                <td className="py-3 px-4 font-medium">Fibras</td>
                <td className="text-right py-3 px-4">{results.fibras.toFixed(1)}g</td>
                <td className="text-right py-3 px-4">-</td>
                <td className="text-right py-3 px-4">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
