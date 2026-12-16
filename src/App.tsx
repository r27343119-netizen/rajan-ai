/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Project, Template } from './types';
import { INITIAL_PROJECTS, STOCK_MEDIA } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { Studio } from './components/Studio';
import { VoiceLibrary } from './components/VoiceLibrary';
import { Templates } from './components/Templates';
import { Analytics } from './components/Analytics';
import { Pricing } from './components/Pricing';
import { ExportModal } from './components/ExportModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [currentProject, setCurrentProject] = useState<Project>(INITIAL_PROJECTS[0]);
  const [creditsRemaining, setCreditsRemaining] = useState<number>(1450);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const handleOpenProject = (proj: Project) => {
    setCurrentProject(proj);
    setActiveTab('studio');
  };

  const handleCreateNewProject = (prompt: string, aspectRatio: '16:9' | '9:16' | '1:1', language: string, template?: Template, serverScenes?: any[]) => {
    const scenes = serverScenes && serverScenes.length > 0 ? serverScenes : [
      {
        id: `scene-1`,
        title: 'Introduction Hook',
        narration: `Welcome to our exciting exploration of ${prompt}. Let's discover what makes this remarkable.`,
        visualQuery: 'digital technology code',
        visualType: 'video',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-code-31910-large.mp4',
        duration: 5,
        transition: 'fade',
        captionStyle: 'karaoke'
      },
      {
        id: `scene-2`,
        title: 'Core Insights & Workflow',
        narration: `Here are the essential highlights and facts you need to know about ${prompt}. Designed for modern creators.`,
        visualQuery: 'modern office team',
        visualType: 'video',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-team-working-in-a-modern-office-41584-large.mp4',
        duration: 5,
        transition: 'slide',
        captionStyle: 'karaoke'
      },
      {
        id: `scene-3`,
        title: 'Future Impact & Vision',
        narration: `Transforming industries worldwide with cutting-edge innovations and smart solutions.`,
        visualQuery: 'galaxy space stars',
        visualType: 'video',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-2210-large.mp4',
        duration: 5,
        transition: 'zoom',
        captionStyle: 'pop'
      },
      {
        id: `scene-4`,
        title: 'Conclusion & Summary',
        narration: `Thank you for watching! Don't forget to subscribe and share your feedback on ${prompt} below.`,
        visualQuery: 'sunset mountain nature',
        visualType: 'video',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-shot-of-a-sunset-over-the-mountains-42617-large.mp4',
        duration: 5,
        transition: 'fade',
        captionStyle: 'standard'
      }
    ];

    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: template ? `${template.title}: ${prompt}` : prompt.slice(0, 45) + '...',
      aspectRatio,
      voiceId: language === 'Hindi' ? 'hi-IN-arjun' : 'en-US-sarah',
      backgroundMusicId: 'music-uplifting',
      musicVolume: 15,
      status: 'ready',
      updatedAt: 'Just now',
      thumbnailUrl: template?.thumbnailUrl || scenes[0].mediaUrl,
      scenes
    };

    setProjects([newProj, ...projects]);
    setCurrentProject(newProj);
    setCreditsRemaining(prev => Math.max(0, prev - 50));
    setActiveTab('studio');
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const handleUpdateProject = (updated: Project) => {
    setCurrentProject(updated);
    setProjects(projects.map(p => p.id === updated.id ? updated : p));
  };

  const handleSelectTemplate = (template: Template) => {
    handleCreateNewProject(template.defaultPrompt, template.aspectRatio, 'English', template);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-violet-600 selection:text-white pb-16">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        creditsRemaining={creditsRemaining}
        onNewProject={() => setActiveTab('dashboard')}
      />

      <main className="animate-fade-in">
        {activeTab === 'dashboard' && (
          <Dashboard
            projects={projects}
            onOpenProject={handleOpenProject}
            onCreateNew={handleCreateNewProject}
            onDeleteProject={handleDeleteProject}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'studio' && (
          <Studio
            project={currentProject}
            onUpdateProject={handleUpdateProject}
            onExport={() => setIsExportModalOpen(true)}
          />
        )}

        {activeTab === 'voices' && <VoiceLibrary />}

        {activeTab === 'templates' && (
          <Templates onSelectTemplate={handleSelectTemplate} />
        )}

        {activeTab === 'analytics' && <Analytics creditsRemaining={creditsRemaining} />}

        {activeTab === 'pricing' && <Pricing />}
      </main>

      {isExportModalOpen && (
        <ExportModal
          projectTitle={currentProject.title}
          onClose={() => setIsExportModalOpen(false)}
        />
      )}
    </div>
  );
}
