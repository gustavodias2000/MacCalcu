import { useCallback } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * CUSTOM HOOK - usePDFExport
 * Gerencia exportação de resultados em PDF usando jsPDF e html2canvas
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

interface FormData {
  pesoAtual: string;
  pesoIdeal: string;
  altura: string;
  idade: string;
  sexo: string;
}

export const usePDFExport = () => {
  const generatePDF = useCallback(async (
    formData: FormData,
    results: CalculationResults,
    mealPlan?: any
  ) => {
    try {
      // Criar documento PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let yPosition = 20;

      // Cores
      const primaryColor = [16, 185, 129]; // Verde-menta
      const textColor = [45, 52, 54]; // Cinza escuro
      const lightGray = [232, 230, 225]; // Cinza claro

      // Cabeçalho
      pdf.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      pdf.rect(0, 0, pageWidth, 40, 'F');

      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(24);
      pdf.text('MacroCalc', 20, 20);
      pdf.setFontSize(10);
      pdf.text('Relatório Nutricional Personalizado', 20, 28);

      yPosition = 50;

      // Seção: Dados Pessoais
      pdf.setTextColor(textColor[0], textColor[1], textColor[2]);
      pdf.setFontSize(14);
      (pdf.setFont as any)(undefined, 'bold');
      pdf.text('Dados Pessoais', 20, yPosition as any);
      yPosition += 10;

      pdf.setFontSize(10);
      (pdf.setFont as any)(undefined, 'normal');
      pdf.text(`Peso Atual: ${formData.pesoAtual} kg`, 20, yPosition as any);
      yPosition += 6;
      pdf.text(`Peso Ideal: ${formData.pesoIdeal} kg`, 20, yPosition as any);
      yPosition += 6;
      pdf.text(`Altura: ${formData.altura} cm`, 20, yPosition as any);
      yPosition += 6;
      pdf.text(`Idade: ${formData.idade} anos`, 20, yPosition as any);
      yPosition += 6;
      pdf.text(`Sexo: ${formData.sexo === 'masculino' ? 'Masculino' : 'Feminino'}`, 20, yPosition as any);
      yPosition += 15;

      // Seção: IMC
      pdf.setFontSize(14);
      (pdf.setFont as any)(undefined, 'bold');
      pdf.text('Índice de Massa Corporal (IMC)', 20, yPosition as any);
      yPosition += 10;

      pdf.setFontSize(10);
      (pdf.setFont as any)(undefined, 'normal');
      pdf.text(`IMC Atual: ${results.imcAtual} kg/m²`, 20, yPosition as any);
      yPosition += 6;
      (pdf.setFont as any)(undefined, 'bold');
      pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      pdf.text(`Classificação: ${results.classificacaoIMC}`, 20, yPosition as any);
      yPosition += 15;

      // Seção: Macronutrientes
      pdf.setTextColor(textColor[0], textColor[1], textColor[2]);
      pdf.setFontSize(14);
      (pdf.setFont as any)(undefined, 'bold');
      pdf.text('Macronutrientes Diários', 20, yPosition as any);
      yPosition += 10;

      // Tabela de macronutrientes
      pdf.setFontSize(9);
      (pdf.setFont as any)(undefined, 'bold');
      
      // Cabeçalho da tabela
      pdf.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
      pdf.rect(20, yPosition - 5, 170, 6, 'F');
      pdf.text('Nutriente', 25, yPosition as any);
      pdf.text('Quantidade', 80, yPosition as any);
      pdf.text('Calorias', 120, yPosition as any);
      pdf.text('% do Total', 155, yPosition as any);
      yPosition += 8;

      // Dados da tabela
      (pdf.setFont as any)(undefined, 'normal');
      const tableData = [
        {
          nutrient: 'Proteína',
          quantity: `${results.proteina.toFixed(1)}g`,
          calories: `${Math.round(results.proteina * 4)} kcal`,
          percentage: `${((results.proteina * 4) / results.calorias * 100).toFixed(1)}%`,
        },
        {
          nutrient: 'Carboidratos',
          quantity: `${results.carboidratos.toFixed(1)}g`,
          calories: `${Math.round(results.carboidratos * 4)} kcal`,
          percentage: `${((results.carboidratos * 4) / results.calorias * 100).toFixed(1)}%`,
        },
        {
          nutrient: 'Gordura',
          quantity: `${results.gordura.toFixed(1)}g`,
          calories: `${Math.round(results.gordura * 9)} kcal`,
          percentage: `${((results.gordura * 9) / results.calorias * 100).toFixed(1)}%`,
        },
        {
          nutrient: 'Fibras',
          quantity: `${results.fibras.toFixed(1)}g`,
          calories: '-',
          percentage: '-',
        },
      ];

      tableData.forEach((row) => {
        pdf.text(row.nutrient, 25, yPosition as any);
        pdf.text(row.quantity, 80, yPosition as any);
        pdf.text(row.calories, 120, yPosition as any);
        pdf.text(row.percentage, 155, yPosition as any);
        yPosition += 6;
      });

      // Total
      (pdf.setFont as any)(undefined, 'bold');
      pdf.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
      pdf.rect(20, yPosition - 3, 170, 6, 'F');
      pdf.text('TOTAL', 25, yPosition as any);
      pdf.text('-', 80, yPosition as any);
      pdf.text(`${results.calorias} kcal`, 120, yPosition as any);
      pdf.text('100%', 155, yPosition as any);
      yPosition += 15;

      // Aviso importante
      pdf.setTextColor(146, 64, 14); // Cor de aviso
      pdf.setFontSize(8);
      (pdf.setFont as any)(undefined, 'bold');
      pdf.text('⚠️ IMPORTANTE:', 20, yPosition as any);
      yPosition += 4;
      (pdf.setFont as any)(undefined, 'normal');
      pdf.setTextColor(textColor[0], textColor[1], textColor[2]);
      const warningText = 'Este relatório é uma orientação geral. Para um plano nutricional personalizado e seguro, consulte um nutricionista profissional.';
      const lines = pdf.splitTextToSize(warningText, 170);
      pdf.text(lines as any, 20, yPosition as any);
      yPosition += 10;

      // Rodapé
      pdf.setFontSize(8);
      pdf.setTextColor(122, 122, 122);
      pdf.text(`Gerado em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}`, 20, pageHeight - 10 as any);
      pdf.text('MacroCalc © 2026 - Seu guia nutricional personalizado', 20, pageHeight - 5 as any);

      // Salvar PDF
      pdf.save(`MacroCalc-Relatorio-${new Date().toISOString().split('T')[0]}.pdf`);

      return true;
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      return false;
    }
  }, []);

  return { generatePDF };
};
