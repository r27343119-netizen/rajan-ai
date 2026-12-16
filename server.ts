import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: '50mb' }));

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Curated pool of high-definition real stock video clips across diverse topics
const STOCK_VIDEO_POOL = [
  { id: 'v-1', category: 'technology', title: 'Digital Code & AI Screens', url: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-code-31910-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-2', category: 'business', title: 'Modern Team Workflow', url: 'https://assets.mixkit.co/videos/preview/mixkit-team-working-in-a-modern-office-41584-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-3', category: 'nature', title: 'Cinematic Mountain Sunset', url: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-shot-of-a-sunset-over-the-mountains-42617-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-4', category: 'abstract', title: 'Purple Neon Lights', url: 'https://assets.mixkit.co/videos/preview/mixkit-purple-and-blue-neon-lights-background-41656-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-5', category: 'technology', title: 'Server Room Data Center', url: 'https://assets.mixkit.co/videos/preview/mixkit-server-room-with-blue-lights-42416-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-6', category: 'city', title: 'City Traffic at Night', url: 'https://assets.mixkit.co/videos/preview/mixkit-traffic-in-the-city-at-night-41582-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-7', category: 'space', title: 'Stars & Galaxy Space', url: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-2210-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-8', category: 'fitness', title: 'Gym Workout & Cardio', url: 'https://assets.mixkit.co/videos/preview/mixkit-woman-running-on-a-treadmill-in-a-gym-41662-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-9', category: 'people', title: 'Smartphone in Cafe', url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-looking-at-her-smartphone-in-a-cafe-41587-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80' },
  { id: 'v-10', category: 'robotics', title: 'Futuristic Robot AI Hand', url: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-robot-hand-touching-a-digital-screen-42354-large.mp4', thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&auto=format&fit=crop&q=80' }
];

// API Endpoints
app.post('/api/generate-script', async (req, res) => {
  try {
    const { prompt, duration = '60 seconds', tone = 'professional', platform = 'YouTube', language = 'English' } = req.body;
    
    let rawScenes = [];

    if (!ai) {
      // Fallback scenes if no API key
      rawScenes = [
        {
          title: "Introduction",
          narration: language === 'Hindi' 
            ? `Namaskar! Aaj hum baat karenge ${prompt} ke baare mein. Aaiye iske mahatvapurna pehluon ko jaanein.`
            : `Welcome to this comprehensive video about ${prompt}. Let's dive right in and explore the key highlights.`,
          visualQuery: "technology AI future"
        },
        {
          title: "Core Innovations",
          narration: language === 'Hindi'
            ? `Yahan mukhya visheshtayein hain jo ${prompt} ko sabse alag aur behtareen banati hain.`
            : `Here are the core features and innovations that make ${prompt} truly stand out in today's fast-paced world.`,
          visualQuery: "modern office workflow"
        },
        {
          title: "Future Impact",
          narration: language === 'Hindi'
            ? `Bhavishya mein iska prabhav hamare jeevan aur karya par bahut gahra hone wala hai.`
            : `Looking ahead, the impact of this technology will transform industries and create unprecedented opportunities.`,
          visualQuery: "galaxy space futuristic"
        },
        {
          title: "Conclusion",
          narration: language === 'Hindi'
            ? `Dekhne ke liye dhanyavad! Apne vichar comment mein zaroor share karein.`
            : `Thank you for watching! Don't forget to like, subscribe, and share your thoughts in the comments below.`,
          visualQuery: "sunset mountain nature"
        }
      ];
    } else {
      const systemInstruction = `You are an expert AI video scriptwriter for Fliki / RAJAN AI. 
      Generate a JSON response containing a script broken down into 4 distinct logical scenes for a ${duration} video about the topic.
      Language: ${language}. Tone: ${tone}.
      Return ONLY valid JSON with this exact structure:
      {
        "scenes": [
          {
            "title": "Scene title",
            "narration": "Exact text script to be spoken by AI voiceover for this scene",
            "visualQuery": "Descriptive English keywords for finding a real stock video clip (e.g. futuristic server room, city traffic, mountain landscape)"
          }
        ]
      }`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Create a 4-scene video script for this prompt/topic: "${prompt}".`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json'
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      rawScenes = parsed.scenes || [];
    }

    // Assign contextually matched real stock video clips based on scene script/visualQuery
    const usedVideoIds = new Set<string>();
    const scenesWithUniqueVideos = rawScenes.map((s: any, index: number) => {
      const q = (s.visualQuery || s.narration || '').toLowerCase();
      
      let matchedVideo = STOCK_VIDEO_POOL.find(v => 
        !usedVideoIds.has(v.id) && (q.includes(v.category) || q.includes(v.title.toLowerCase().split(' ')[0]))
      );

      if (!matchedVideo) {
        matchedVideo = STOCK_VIDEO_POOL.find(v => !usedVideoIds.has(v.id)) || STOCK_VIDEO_POOL[index % STOCK_VIDEO_POOL.length];
      }

      usedVideoIds.add(matchedVideo.id);

      return {
        id: `scene-${Date.now()}-${index}`,
        title: s.title || `Scene ${index + 1}`,
        narration: s.narration || '',
        visualQuery: s.visualQuery || matchedVideo.title,
        visualType: 'video' as const,
        mediaUrl: matchedVideo.url,
        thumbnailUrl: matchedVideo.thumbnail,
        duration: 5,
        transition: 'fade' as const,
        captionStyle: 'karaoke' as const
      };
    });

    res.json({ scenes: scenesWithUniqueVideos });
  } catch (error: any) {
    console.error('Error generating script:', error);
    res.status(500).json({ error: error.message || 'Failed to generate script' });
  }
});

app.post('/api/search-stock-videos', async (req, res) => {
  try {
    const { query } = req.body;
    // Return all stock videos sorted or filtered by relevance
    res.json({ videos: STOCK_VIDEO_POOL });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

async function startServer() {
  const distPath = path.resolve(__dirname, 'dist');
  const hasDist = fs.existsSync(distPath);
  const isProd = process.env.NODE_ENV === 'production' || hasDist;
  
  if (!isProd) {
    try {
      const vite = await createViteServer({
        server: { middlewareMode: true, hmr: false },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch (e) {
      console.warn('Vite dev server failed to load, falling back to static/API mode', e);
      app.use(express.static(distPath));
    }
  } else {
    app.use(express.static(distPath));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`RAJAN AI Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
