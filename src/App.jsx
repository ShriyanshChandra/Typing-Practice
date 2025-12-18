import React, { useState, useEffect } from 'react';
import { useTypingEngine } from './hooks/useTypingEngine';
import TypingArea from './components/TypingArea';
import VirtualKeyboard from './components/VirtualKeyboard';
import SettingsModal from './components/SettingsModal';
import { themes } from './utils/themes';

function App() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('typing_settings_v1');
    const defaults = {
      sound: false,
      aiMode: false,
      apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
      wordCount: 25,
      keys: {
        all: true,
        middleRow: false,
        topRow: false,
        bottomRow: false,
        capitalize: false,
        basicPunctuation: false,
        advancedPunctuation: false,
        coding: false,
        custom: false
      },
      customKeys: [],
      wordCount: 25,
      showFingerGuides: false
    };

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Deep merge keys to ensure structure exists
        return {
          ...defaults,
          ...parsed,
          keys: { ...defaults.keys, ...(parsed.keys || {}) }
        };
      } catch (e) {
        console.error("Failed to parse settings", e);
        return defaults;
      }
    }
    return defaults;
  });

  useEffect(() => {
    localStorage.setItem('typing_settings_v1', JSON.stringify(settings));
  }, [settings]);

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const { text, cursor, errors, wpm, accuracy, lastPressedKey, reset, handleKeyPress } = useTypingEngine(settings);
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('typing_theme');
    return saved || 'neon';
  });

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('typing_theme', currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    const theme = themes[currentTheme];
    if (theme) {
      Object.entries(theme.colors).forEach(([key, value]) => {
        document.documentElement.style.setProperty(key, value);
      });

      // Apply background image if it exists
      if (theme.backgroundImage) {
        document.body.style.backgroundImage = theme.backgroundImage;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundRepeat = 'no-repeat';
        document.body.style.backgroundAttachment = 'fixed';
      } else {
        document.body.style.backgroundImage = '';
        document.body.style.backgroundSize = '';
        document.body.style.backgroundPosition = '';
        document.body.style.backgroundRepeat = '';
        document.body.style.backgroundAttachment = '';
      }
    }
  }, [currentTheme]);


  return (
    <div className="app-container">
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
          Typing<span style={{ color: 'var(--accent-color)' }}>Pro</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Master touch typing with adaptive lessons</p>

        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>

          {/* Theme Dropdown */}
          <div style={{ position: 'relative' }}>
            <select
              value={currentTheme}
              onChange={(e) => setCurrentTheme(e.target.value)}
              style={{
                appearance: 'none',
                background: 'var(--surface-color)',
                color: 'var(--text-primary)',
                border: '1px solid var(--surface-color)',
                padding: '0.5rem 2rem 0.5rem 1rem',
                borderRadius: '0.5rem',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                cursor: 'pointer',
                outline: 'none',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              {Object.entries(themes).map(([key, theme]) => (
                <option key={key} value={key}>{theme.name}</option>
              ))}
            </select>
            {/* Custom Arrow */}
            <div style={{
              position: 'absolute',
              right: '0.8rem',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              color: 'var(--text-secondary)',
              fontSize: '0.8rem'
            }}>
              ▼
            </div>
          </div>

          {/* Settings Button */}
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="settings-btn"
            title="Settings"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z m-0.22 14a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
            </svg>
          </button>
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <div style={{
          display: 'flex',
          gap: '2rem',
          marginBottom: '2rem',
          color: 'var(--text-secondary)',
          fontWeight: 'bold',
          fontSize: '1.2rem'
        }}>
          <div>WPM: <span style={{ color: 'var(--accent-color)' }}>{wpm}</span></div>
          <div>Accuracy: <span style={{ color: accuracy === null ? 'var(--text-secondary)' : `hsl(${Math.max(0, (accuracy - 60) * 3)}, 100%, 50%)` }}>{accuracy === null ? '-' : accuracy + '%'}</span></div>
          <div>Score: <span style={{ color: 'var(--accent-color)' }}>{accuracy === null ? 0 : Math.round((wpm * accuracy) / 10)}</span></div>
        </div>

        <div style={{
          padding: '2rem',
          background: 'var(--surface-color)',
          borderRadius: '1rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          width: '100%',
          maxWidth: '1300px',
          minHeight: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <TypingArea
            text={text}
            cursor={cursor}
            errors={errors}
            onKeyPress={handleKeyPress}
          />
        </div>

        <VirtualKeyboard
          activeKey={text[cursor]}
          pressedKey={lastPressedKey}
          showFingerGuides={settings.showFingerGuides}
        />
      </main>

      <footer style={{ marginTop: 'auto', padding: '2rem 0', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
        <p>&copy; {new Date().getFullYear()} TypingPro. Practice makes perfect.</p>
      </footer>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsChange={setSettings}
      />
    </div>
  );
}

export default App;
