import { GoogleGenAI } from "@google/genai";
import { DashboardState, ReportStatus, SensorStatus } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateExecutiveSummary = async (data: DashboardState): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Prepare a comprehensive context for the AI
    const criticalSensors = data.sensors.filter(s => s.status === SensorStatus.CRITICAL);
    const newReports = data.reports.filter(r => r.status === ReportStatus.NEW);
    const activeStaff = data.staff.filter(s => s.status === 'Active').length;
    const totalStaff = data.staff.length;
    const topGroup = data.communityGroups.sort((a,b) => b.score - a.score)[0];
    
    const context = {
      timestamp: data.lastUpdated.toISOString(),
      summary: {
        total_reports: data.reports.length,
        new_reports_count: newReports.length,
        staff_availability: `${activeStaff}/${totalStaff}`,
        critical_traffic: criticalSensors.map(s => s.name),
      },
      urgent_incidents: newReports.map(r => ({ type: r.category, loc: r.location, desc: r.details })),
      top_community_group: topGroup ? `${topGroup.name} (${topGroup.location})` : 'N/A'
    };

    const prompt = `
      Bertindaklah sebagai Asisten Cerdas untuk Camat Gerung (Sistem GTSS).
      Analisis data operasional kota berikut:
      
      ${JSON.stringify(context, null, 2)}

      Tugas:
      1. Berikan "Executive Summary" singkat (maks 2 kalimat) tentang situasi ketertiban & lalu lintas terkini.
      2. Berikan 1 rekomendasi taktis spesifik. Contoh: "Kerahkan Satpol PP ke [Lokasi] karena [Alasan]" atau "Berikan apresiasi kepada [Group] karena kinerja tinggi".
      
      Gaya bahasa: Formal, tegas, pemerintahan, namun modern.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });

    return response.text || "Sistem tidak dapat memberikan analisis saat ini.";

  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return "Maaf, sistem AI sedang sibuk. Mohon coba lagi beberapa saat lagi.";
  }
};