import { GoogleGenAI } from "@google/genai";
import { Student } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStudentInsight = async (student: Student): Promise<string> => {
  try {
    const prompt = `
      Act as a senior academic advisor. Analyze the following student data and provide a constructive, professional 
      performance review (max 3 sentences). Highlight strengths or areas for improvement based on GPA and attendance.
      
      Student Name: ${student.firstName} ${student.lastName}
      Department: ${student.department}
      GPA: ${student.gpa} (Scale 4.0)
      Attendance: ${student.attendance}%
      Status: ${student.status}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Unable to generate insight at this time.";
  } catch (error) {
    console.error("Error generating insight:", error);
    return "AI service is currently unavailable. Please check your API key configuration.";
  }
};

export const generateDepartmentAnalysis = async (students: Student[]): Promise<string> => {
    try {
        const dataSummary = students.map(s => `${s.department}: GPA ${s.gpa}`).join('\n');
        const prompt = `
            Analyze this raw student data and provide a brief strategic summary of department performance. 
            Identify which department seems to be struggling or excelling based on GPA trends.
            Keep it under 50 words.
            
            Data:
            ${dataSummary}
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text || "Analysis unavailable.";
    } catch (error) {
        console.error("Error generating department analysis:", error);
        return "Department analysis failed.";
    }
}
