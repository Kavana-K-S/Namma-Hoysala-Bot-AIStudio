
import React, { useState, useCallback, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import InfoScreen from './components/InfoScreen';
import ChatbotOverlay from './components/ChatbotOverlay';
import { LanguageCode } from './types';
import { TEMPLES } from './constants';

const App: React.FC = () => {
  const [screen, setScreen] = useState<'welcome' | 'info'>('welcome');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isChatOpen, setChatOpen] = useState<boolean>(false);
  const [initialTempleId, setInitialTempleId] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const templeId = urlParams.get('temple');
    if (templeId && TEMPLES.some(t => t.id === templeId)) {
      setInitialTempleId(templeId);
      setScreen('info');
    }
  }, []);

  const handleStart = useCallback((lang: LanguageCode) => {
    setLanguage(lang);
    setScreen('info');
    setInitialTempleId(null);
    window.history.replaceState({}, document.title, window.location.pathname);
  }, []);

  const handleBack = useCallback(() => {
    setScreen('welcome');
    setInitialTempleId(null);
    window.history.replaceState({}, document.title, window.location.pathname);
  }, []);

  const handleOpenChat = useCallback(() => {
    setChatOpen(true);
  }, []);

  const handleCloseChat = useCallback(() => {
    setChatOpen(false);
  }, []);

  return (
    <div className="min-h-screen w-full font-sans bg-gray-100">
      <div style={{ display: screen === 'welcome' ? 'block' : 'none' }}>
        <WelcomeScreen onStart={handleStart} />
      </div>
      <div style={{ display: screen === 'info' ? 'block' : 'none' }}>
        <InfoScreen
          onBack={handleBack}
          onStartChat={handleOpenChat}
          initialTempleId={initialTempleId}
        />
      </div>
      
      {isChatOpen && (
        <ChatbotOverlay languageCode={language} onClose={handleCloseChat} />
      )}
    </div>
  );
};

export default App;
