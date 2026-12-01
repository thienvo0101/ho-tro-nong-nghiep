import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY?.trim() &&
        process.env.GEMINI_API_KEY.trim() !== 'MY_GEMINI_API_KEY'
    );
    res.json({ ok: true, aiConfigured: hasKey });
  });

  app.post('/api/diagnose', async (req: Request, res: Response) => {
    try {
      const { imageBase64, mimeType, language, plantHint } = req.body ?? {};

      if (!imageBase64 || typeof imageBase64 !== 'string') {
        res.status(400).json({ error: 'Missing imageBase64 payload.' });
        return;
      }

      const normalizedMime =
        typeof mimeType === 'string' ? mimeType.toLowerCase().trim() : 'image/jpeg';
      if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
        res.status(400).json({
          error: 'Unsupported image format. Please use JPG, PNG, or WEBP.',
        });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          code: 'API_KEY_MISSING',
          error:
            language === 'en'
              ? 'Gemini API key is not configured on the server yet. Please configure GEMINI_API_KEY in Settings > Secrets or test using a sample leaf below.'
              : 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập khóa trong Settings > Secrets hoặc dùng ảnh mẫu bên dưới để xem trước.',
        });
        return;
      }

      const targetLang = language === 'en' ? 'English' : 'Vietnamese';
      const hintLine =
        typeof plantHint === 'string' && plantHint.trim().length > 0
          ? `Farmer hint about the plant: ${plantHint.trim()}.`
          : '';

      const prompt = [
        `You are an experienced agricultural plant pathologist and agronomist.`,
        `Analyze the uploaded plant/leaf image carefully and return a clear, practical diagnosis in ${targetLang}.`,
        hintLine,
        `Requirements:`,
        `- Identify the crop or plant species as accurately as possible (common name and scientific name).`,
        `- Classify healthStatus strictly as one of: "healthy", "mild", or "critical".`,
        `- If healthy, set diseaseName to "${
          language === 'en' ? 'No disease detected' : 'Không phát hiện bệnh'
        }" and provide preventive care guidance.`,
        `- Provide 3-4 specific root causes (fungal, bacterial, viral, pest, nutrient deficiency, or environmental stress).`,
        `- Provide step-by-step organic remedies and safe chemical/mineral treatment options with practical dosage/timing advice.`,
        `- Provide actionable prevention tips for upcoming weeks.`,
        `- Write all descriptive fields strictly in ${targetLang}.`,
      ]
        .filter(Boolean)
        .join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: normalizedMime === 'image/jpg' ? 'image/jpeg' : normalizedMime,
                data: imageBase64,
              },
            },
            { text: prompt },
          ],
        },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              plantName: {
                type: Type.STRING,
                description: 'Common name of the identified plant in target language.',
              },
              scientificName: {
                type: Type.STRING,
                description: 'Botanical scientific name.',
              },
              healthStatus: {
                type: Type.STRING,
                description: 'One of: healthy, mild, critical.',
              },
              diseaseName: {
                type: Type.STRING,
                description: 'Detected disease, pest, or nutrient deficiency name.',
              },
              confidenceLevel: {
                type: Type.STRING,
                description: 'Short confidence assessment, e.g. High (92%) or Cao (92%).',
              },
              summary: {
                type: Type.STRING,
                description: 'Concise 2-sentence visual symptom summary.',
              },
              rootCauses: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 root causes.',
              },
              organicTreatments: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 organic or biological treatment steps.',
              },
              chemicalTreatments: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 4 targeted active ingredients or safe dosage tips.',
              },
              preventionTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 long-term prevention measures.',
              },
            },
            required: [
              'plantName',
              'scientificName',
              'healthStatus',
              'diseaseName',
              'confidenceLevel',
              'summary',
              'rootCauses',
              'organicTreatments',
              'chemicalTreatments',
              'preventionTips',
            ],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({
          error:
            language === 'en'
              ? 'Empty response received from Gemini model.'
              : 'Mô hình Gemini không trả về nội dung chẩn đoán.',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      const validStatus = ['healthy', 'mild', 'critical'].includes(parsed.healthStatus)
        ? parsed.healthStatus
        : 'mild';

      res.json({
        ...parsed,
        healthStatus: validStatus,
        isSample: false,
      });
    } catch (err: unknown) {
      console.error('Diagnosis error:', err);
      const message =
        err instanceof Error ? err.message : 'Unexpected server error during diagnosis.';
      const status = message.includes('403') || message.includes('PERMISSION_DENIED')
        ? 403
        : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
        ? 429
        : 500;
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const { fullName, contact, topic, message } = req.body ?? {};
    if (
      typeof fullName !== 'string' ||
      fullName.trim().length < 2 ||
      typeof contact !== 'string' ||
      contact.trim().length < 5 ||
      typeof message !== 'string' ||
      message.trim().length < 8
    ) {
      res.status(400).json({ error: 'Invalid contact inquiry fields.' });
      return;
    }

    res.json({
      ok: true,
      ticketId: `AG-${Math.floor(100000 + Math.random() * 900000)}`,
      topic: typeof topic === 'string' ? topic : 'general',
      receivedAt: new Date().toISOString(),
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AgriCare AI server running on http://0.0.0.0:${PORT}`);
  });
}

createApp();
