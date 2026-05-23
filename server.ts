import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of the Gemini client to avoid crashes on startup if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
  }
  return aiClient;
}

// --------------------------------------------------------
// API ENDPOINTS
// --------------------------------------------------------

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 1. Generate Custom Encouraging Profile Assessment based on Onboarding
app.post('/api/generate-profile', async (req, res) => {
  const { answers } = req.body;
  if (!answers) {
    return res.status(400).json({ error: 'Missing onboarding answers' });
  }

  const ai = getAiClient();
  const exam = answers.targetExam || 'WAEC';
  const subjects = (answers.stressSubjects || []).join(', ') || 'general subjects';
  const emotion = answers.emotionalState || 'trying-best';
  const struggles = (answers.performanceFactors || []).join(', ') || 'time management';
  const motivations = (answers.futureMotivations || []).join(', ') || 'successful admission';

  const defaultProfile = {
    headline: 'You are more capable than you currently believe.',
    encouragement: 'Your academic goals are within arm’s reach. While you deal with pressures like ' + struggles + ', similar students with your habit profile often see a 15-20% boost in overall passing confidence within 30 days of consistent micro-practice.',
    strengths: ['Analytical capacity', 'Strong motivation for ' + (answers.futureMotivations?.[0] || 'success'), 'Focused comprehension'],
    growthAreas: [subjects.split(', ')[0] + ' consistency', 'Developing fast CBT timing strategies'],
    estimatedImprovement: 'High (+20-25% Score Lift Potential)',
    recommendedDailyMins: 25,
    predictedReadiness: 72,
  };

  if (!ai) {
    // Elegant template rendering with user onboarding data to make it feel deeply personalized even without API key
    return res.json(defaultProfile);
  }

  try {
    const prompt = `
      You are an elite, highly encouraging, and empathetic academic mental coach guiding a Nigerian candidate.
      The candidate is preparing for ${exam}.
      They chose subjects to improve fastest: ${subjects}.
      They honestly feel: "${emotion}".
      What usually affects them: ${struggles}.
      Their core motivation: ${motivations}.

      Provide an emotionally reassuring profile assessment in JSON format.
      DO NOT USE the word "weakness" or any shaming synonyms. Use "focus areas", "growth opportunities" or "developing skill".
      The message must build incredible belief, reassure them, and show they are not starting from zero.

      The JSON must contain:
      {
        "headline": "A short, beautiful headline of peak reassurance (e.g. 'Your mind is already set for success')",
        "encouragement": "A reassuring 2-3 sentence paragraph starting with the concept that they are highly capable and showing how their struggles with ${struggles} are normal but completely manageable",
        "strengths": ["3 distinct academic or psychological strengths based on their answers"],
        "growthAreas": ["2 encouragingly phrased focus growth areas based on dry or stressed subjects"],
        "estimatedImprovement": "A short metric (e.g. 'High improvement potential (+25%)')",
        "recommendedDailyMins": 25,
        "predictedReadiness": 72
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['headline', 'encouragement', 'strengths', 'growthAreas', 'estimatedImprovement', 'recommendedDailyMins', 'predictedReadiness'],
          properties: {
            headline: { type: Type.STRING },
            encouragement: { type: Type.STRING },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            growthAreas: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            estimatedImprovement: { type: Type.STRING },
            recommendedDailyMins: { type: Type.INTEGER },
            predictedReadiness: { type: Type.INTEGER },
          },
        },
      },
    });

    const data = JSON.parse(response.text.trim());
    return res.json(data);
  } catch (error: any) {
    console.error('Gemini generate-profile error:', error);
    return res.json(defaultProfile);
  }
});

// 2. Generate custom encouragement CBT micro-success test (5 questions)
app.post('/api/generate-questions', async (req, res) => {
  const { exam, subjects } = req.body;

  const ai = getAiClient();
  if (!ai) {
    // Standard response (the client will automatically fall back to MOCK_QUESTIONS_DATABASE for accuracy)
    return res.json({ useBackup: true });
  }

  try {
    const selectedSubjects = subjects && subjects.length > 0 ? subjects.slice(0, 3).join(', ') : 'General Knowledge';
    const prompt = `
      You are an expert curriculum designer for examinations like ${exam}.
      Generate a set of 5 multiple choice questions on the subjects or topics around: ${selectedSubjects}.
      
      STRICT REQUIREMENT for the layout:
      - 2 Easy questions
      - 2 Medium questions
      - 1 confidence-building "Stretch" question that seems complex but has clean, logical clues so that the student feels incredibly capable when they answer it correctly.
      
      CRITICAL RULE:
      Every question must have an "explanation" property that is warm, constructive, encouraging and praises the student, proving "You already know more than you think!". Do not shame!
      
      Return a JSON array of 5 questions according to the schema:
      {
        "questions": [
          {
            "id": 1,
            "subject": "The specific subject",
            "question": "The question body",
            "options": ["Option A", "Option B", "Option C", "Option D"],
            "correctIndex": 0,
            "explanation": "Constructive explanation proving they possess stellar academic logic",
            "difficulty": "easy" 
          }
        ]
      }
      The difficulty values must be 'easy', 'medium', or 'confident-stretch'.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['questions'],
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['id', 'subject', 'question', 'options', 'correctIndex', 'explanation', 'difficulty'],
                properties: {
                  id: { type: Type.INTEGER },
                  subject: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                  difficulty: { type: Type.STRING }, // 'easy' | 'medium' | 'confident-stretch'
                },
              },
            },
          },
        },
      },
    });

    const data = JSON.parse(response.text.trim());
    return res.json({ useBackup: false, questions: data.questions });
  } catch (error) {
    console.error('Gemini generate-questions error:', error);
    return res.json({ useBackup: true });
  }
});


// --------------------------------------------------------
// VITE DEV SERVER AND PRODUCTION ASSET SERVING
// --------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Dynamic Academic Prep server running on http://localhost:${PORT}`);
  });
}

startServer();
