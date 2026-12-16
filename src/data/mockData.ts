import { Voice, Template, StockMedia, Project } from '../types';

export const AI_VOICES: Voice[] = [
  {
    id: 'en-US-sarah',
    name: 'Sarah',
    gender: 'female',
    accent: 'American',
    language: 'English (US)',
    sampleText: 'Hello! I can bring your script to life with crystal-clear emotion and natural pacing.',
    style: 'Professional & Warm',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'en-US-marcus',
    name: 'Marcus',
    gender: 'male',
    accent: 'American',
    language: 'English (US)',
    sampleText: 'Welcome to the future of AI-powered video creation. Let us build something extraordinary together.',
    style: 'Deep & Authoritative',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'en-GB-charlotte',
    name: 'Charlotte',
    gender: 'female',
    accent: 'British',
    language: 'English (UK)',
    sampleText: 'Delight your audience with sophisticated storytelling and impeccable narration.',
    style: 'Elegant & Articulate',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'en-AU-liam',
    name: 'Liam',
    gender: 'male',
    accent: 'Australian',
    language: 'English (Australia)',
    sampleText: 'Gday! Ready to make your social media videos stand out from the crowd?',
    style: 'Energetic & Casual',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'es-ES-sofia',
    name: 'Sofía',
    gender: 'female',
    accent: 'Spanish',
    language: 'Spanish (Spain)',
    sampleText: 'Transforma tus ideas en videos impresionantes con inteligencia artificial.',
    style: 'Smooth & Expressive',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'hi-IN-arjun',
    name: 'Arjun',
    gender: 'male',
    accent: 'Indian',
    language: 'Hindi / English',
    sampleText: 'Apne vicharon ko shandar videos mein badlein bas kuch hi seconds mein.',
    style: 'Clear & Engaging',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'ja-JP-hina',
    name: 'Hina',
    gender: 'female',
    accent: 'Japanese',
    language: 'Japanese',
    sampleText: 'AIの力で、あなたのストーリーを素晴らしい動画に仕上げます。',
    style: 'Calm & Professional',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80'
  }
];

export const STOCK_MEDIA: StockMedia[] = [
  {
    id: 'media-1',
    title: 'Futuristic AI Technology',
    type: 'video',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-code-31910-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    duration: 5,
    category: 'Technology'
  },
  {
    id: 'media-2',
    title: 'Modern Office Workflow',
    type: 'video',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-team-working-in-a-modern-office-41584-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
    duration: 5,
    category: 'Business'
  },
  {
    id: 'media-3',
    title: 'Cinematic Sunset Landscape',
    type: 'video',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-shot-of-a-sunset-over-the-mountains-42617-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80',
    duration: 6,
    category: 'Nature'
  },
  {
    id: 'media-4',
    title: 'Glowing Neon Abstract',
    type: 'video',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-purple-and-blue-neon-lights-background-41656-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&auto=format&fit=crop&q=80',
    duration: 5,
    category: 'Abstract'
  },
  {
    id: 'media-5',
    title: 'E-Commerce Online Shopping',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&auto=format&fit=crop&q=80',
    category: 'Business'
  },
  {
    id: 'media-6',
    title: 'Creative Design Studio',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
    category: 'Creative'
  },
  {
    id: 'media-7',
    title: 'Happy Customer Success',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    category: 'Lifestyle'
  },
  {
    id: 'media-8',
    title: 'Cybersecurity Data Center',
    type: 'video',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-server-room-with-blue-lights-42416-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80',
    duration: 5,
    category: 'Technology'
  }
];

export const BACKGROUND_MUSIC = [
  { id: 'music-none', name: 'None', url: '' },
  { id: 'music-uplifting', name: 'Uplifting Corporate', url: 'https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3' },
  { id: 'music-lofi', name: 'Chill Lo-Fi Study', url: 'https://assets.mixkit.co/music/preview/mixkit-spirit-in-the-woods-139.mp3' },
  { id: 'music-cinematic', name: 'Epic Cinematic Trailer', url: 'https://assets.mixkit.co/music/preview/mixkit-hazy-after-hours-132.mp3' },
  { id: 'music-acoustic', name: 'Happy Acoustic Folk', url: 'https://assets.mixkit.co/music/preview/mixkit-sunny-days-115.mp3' }
];

export const TEMPLATES: Template[] = [
  {
    id: 'tpl-youtube-short',
    title: 'Viral YouTube Short / TikTok',
    category: 'Social Media',
    description: 'Fast-paced hook, dynamic captions, and high-energy narration optimized for vertical feeds.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&auto=format&fit=crop&q=80',
    aspectRatio: '9:16',
    defaultPrompt: '3 fascinating facts about artificial intelligence that will blow your mind',
    scenesCount: 3
  },
  {
    id: 'tpl-saas-explainer',
    title: 'SaaS Product Explainer',
    category: 'Marketing',
    description: 'Showcase your software features, benefits, and call to action with clean professional visuals.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
    aspectRatio: '16:9',
    defaultPrompt: 'Revolutionize your workflow with RAJAN AI automated content creation platform',
    scenesCount: 4
  },
  {
    id: 'tpl-news-update',
    title: 'Tech & Crypto Daily News',
    category: 'News & Media',
    description: 'Broadcast-style news bulletin layout with sleek lower-thirds and authoritative voiceover.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&auto=format&fit=crop&q=80',
    aspectRatio: '16:9',
    defaultPrompt: 'Top breakthroughs in artificial intelligence and quantum computing this week',
    scenesCount: 3
  },
  {
    id: 'tpl-ecommerce-promo',
    title: 'E-Commerce Flash Sale',
    category: 'E-Commerce',
    description: 'High-converting product showcase with urgency triggers and attractive lifestyle background music.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&auto=format&fit=crop&q=80',
    aspectRatio: '1:1',
    defaultPrompt: 'Summer mega sale up to 50% off premium smart accessories',
    scenesCount: 3
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'The Future of Generative AI in 2026',
    aspectRatio: '16:9',
    voiceId: 'en-US-sarah',
    backgroundMusicId: 'music-uplifting',
    musicVolume: 15,
    status: 'ready',
    updatedAt: '2 hours ago',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    scenes: [
      {
        id: 'scene-1',
        title: 'Introduction to AI 2.0',
        narration: 'Artificial intelligence has transformed from simple chatbots into autonomous agents capable of complex reasoning and real-time creation.',
        visualQuery: 'Futuristic AI Technology',
        visualType: 'video',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-code-31910-large.mp4',
        duration: 5,
        transition: 'fade',
        captionStyle: 'karaoke'
      },
      {
        id: 'scene-2',
        title: 'Enterprise Workflow Automation',
        narration: 'Businesses worldwide are accelerating productivity by automating video production, customer support, and multi-lingual marketing campaigns.',
        visualQuery: 'Modern Office Workflow',
        visualType: 'video',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-team-working-in-a-modern-office-41584-large.mp4',
        duration: 5,
        transition: 'slide',
        captionStyle: 'karaoke'
      },
      {
        id: 'scene-3',
        title: 'Join the Creative Revolution',
        narration: 'Get started with RAJAN AI today and bring your most ambitious ideas to life with just a single text prompt.',
        visualQuery: 'Glowing Neon Abstract',
        visualType: 'video',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-purple-and-blue-neon-lights-background-41656-large.mp4',
        duration: 5,
        transition: 'fade',
        captionStyle: 'pop'
      }
    ]
  }
];
