import { GoogleGenAI, Type } from "@google/genai";
import { DailySales, AIAnalysisResult, Marketplace } from "../types";

// const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSalesAnalysis = async (salesData: DailySales[], timeframe: string): Promise<AIAnalysisResult> => {
  // const model = "gemini-2.5-flash";

  // Mock response directly to avoid API key requirement
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        summary: "Análise simulada (API Desabilitada): O desempenho de vendas mostra consistência nos canais principais.",
        strengths: ["Resultados constantes no iFood", "Boa avaliação dos clientes", "Ticket médio estável"],
        weaknesses: ["Dependência alta de um único canal", "Horários de pico com gargalos"],
        recommendations: ["Diversificar canais de venda", "Otimizar operação em horário de pico", "Criar promoções para dias fracos"]
      });
    }, 1000);
  });
  /*
    // Summarize data for the prompt to avoid token limits with raw arrays if they get too big
    const totalSales = salesData.reduce((acc, curr) => acc + curr.total, 0);
    const ifoodTotal = salesData.reduce((acc, curr) => acc + curr[Marketplace.IFOOD], 0);
    const uberTotal = salesData.reduce((acc, curr) => acc + curr[Marketplace.UBER_EATS], 0);
    
    const prompt = `
      Atue como um consultor sênior de restaurantes e análise de dados.
      Analise os seguintes dados de vendas agregados dos últimos ${timeframe}:
      
      - Vendas Totais: R$ ${totalSales.toFixed(2)}
      - iFood: R$ ${ifoodTotal.toFixed(2)}
      - Uber Eats: R$ ${uberTotal.toFixed(2)}
      - (Outros canais compõem o restante)
      
      Tendência Geral: Os dados mostram variação diária típica de restaurante (picos em finais de semana).
      
      Forneça uma análise estruturada em JSON com:
      1. Um resumo executivo curto (summary).
      2. 3 Pontos fortes observados (strengths).
      3. 3 Pontos fracos ou riscos (weaknesses).
      4. 3 Recomendações acionáveis para aumentar lucro e retenção (recommendations).
      
      Fale em Português do Brasil. Seja direto e profissional.
    `;
  
    try {
      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["summary", "strengths", "weaknesses", "recommendations"]
          }
        }
      });
  
      if (response.text) {
        return JSON.parse(response.text) as AIAnalysisResult;
      }
      throw new Error("Resposta vazia da IA");
    } catch (error) {
      console.error("Erro ao gerar análise:", error);
      // Fallback mock in case of API failure or missing key
      return {
        summary: "Não foi possível conectar à IA do Gemini no momento. Verifique sua chave de API.",
        strengths: ["Dados locais carregados com sucesso", "Monitoramento ativo"],
        weaknesses: ["Conexão com IA interrompida"],
        recommendations: ["Tente novamente mais tarde", "Verifique as configurações de rede"]
      };
    }
  */
};
