import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateQuizQuestions(topic: string): Promise<QuizQuestion[]> {
  try {
    let prompt: string;

    if (topic === 'Wichtige Ports') {
        prompt = `Erstelle 5 Multiple-Choice-Fragen zum Thema "Wichtige Netzwerk-Ports" für die IHK-Abschlussprüfung zum Fachinformatiker für Systemintegration. Die Fragen sollen sich ausschließlich auf die folgende Liste beziehen:
- Port 20: TCP, FTP (Daten)
- Port 21: TCP, FTP (Steuerung)
- Port 22: TCP, SSH
- Port 23: TCP, Telnet
- Port 25: TCP, SMTP
- Port 53: TCP/UDP, DNS
- Port 67: UDP, DHCP (Server)
- Port 68: UDP, DHCP (Client)
- Port 80: TCP, HTTP
- Port 110: TCP, POP3
- Port 143: TCP, IMAP
- Port 161: UDP, SNMP
- Port 162: UDP, SNMP Trap
- Port 443: TCP, HTTPS
- Port 3389: TCP, RDP (Remote Desktop)
Jede Frage soll 4 Antwortmöglichkeiten haben, von denen nur eine richtig ist. Die Fragen sollten das Wissen über Portnummer, Protokoll und zugehörigen Dienst testen.`;
    } else {
        prompt = `Erstelle 5 Multiple-Choice-Fragen zum Thema "${topic}" für die IHK-Abschlussprüfung zum Fachinformatiker für Systemintegration. Jede Frage soll 4 Antwortmöglichkeiten haben, von denen nur eine richtig ist. Die Fragen sollten das Verständnis und die Anwendung des Konzepts testen.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: {
                    type: Type.STRING,
                    description: "Die Quizfrage.",
                  },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.STRING,
                    },
                    description: "Ein Array mit 4 Antwortmöglichkeiten.",
                  },
                  correctAnswerIndex: {
                    type: Type.INTEGER,
                    description: "Der Index (0-3) der richtigen Antwort im 'options'-Array.",
                  },
                },
                required: ["question", "options", "correctAnswerIndex"],
              },
            },
          },
          required: ["questions"],
        },
      },
    });

    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString);

    if (parsed && Array.isArray(parsed.questions)) {
      return parsed.questions as QuizQuestion[];
    }
    return [];
  } catch (error) {
    console.error("Error generating quiz questions:", error);
    return [];
  }
}

export async function getHintForQuestion(question: string, options: string[]): Promise<string> {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Gib einen kurzen, subtilen Tipp für die folgende Multiple-Choice-Frage, ohne die Antwort direkt zu verraten. Der Tipp soll zum Nachdenken anregen. Frage: "${question}" Antwortmöglichkeiten: ${options.join(', ')}`,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating hint:", error);
        return "Tipp konnte nicht geladen werden. Versuche es später erneut.";
    }
}
