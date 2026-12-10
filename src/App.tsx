import { useEffect, useState } from 'react';
import { AppFooter } from './components/AppFooter';
import { AppHeader } from './components/AppHeader';
import { BuildWordActivity } from './components/BuildWordActivity';
import { CompletionScreen } from './components/CompletionScreen';
import { DailyReadingActivity } from './components/DailyReadingActivity';
import { HomeScreen } from './components/HomeScreen';
import { SoundLetterActivity } from './components/SoundLetterActivity';
import { ActivityId, getActivityMeta } from './data/activities';
import {
  DEFAULT_TEXT_SCALE,
  parseInitialActivityFromSearch,
  stepTextScale,
  TEXT_SCALE_STEPS,
  TextScalePx,
} from './game/engine';
import { stopSpeech } from './utils/speech';

type ScreenState =
  | { view: 'home' }
  | { view: 'activity'; activityId: ActivityId; runKey: number }
  | { view: 'complete'; activityId: ActivityId };

const STORAGE_TEXT_KEY = 'palavra-em-jogo:text-size';
const STORAGE_AUDIO_KEY = 'palavra-em-jogo:audio-enabled';

function loadSavedTextSize(): TextScalePx {
  try {
    const raw = window.localStorage.getItem(STORAGE_TEXT_KEY);
    const parsed = Number(raw);
    if ((TEXT_SCALE_STEPS as readonly number[]).includes(parsed)) {
      return parsed as TextScalePx;
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_TEXT_SCALE;
}

function loadSavedAudioEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_AUDIO_KEY);
    if (raw === 'false') return false;
    if (raw === 'true') return true;
  } catch {
    // Ignore storage errors
  }
  return true;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenState>(() => {
    if (typeof window !== 'undefined') {
      const initialActivity = parseInitialActivityFromSearch(window.location.search);
      if (initialActivity) {
        return { view: 'activity', activityId: initialActivity, runKey: 1 };
      }
    }
    return { view: 'home' };
  });

  const [completedActivities, setCompletedActivities] = useState<ActivityId[]>([]);
  const [textSize, setTextSize] = useState<TextScalePx>(() => loadSavedTextSize());
  const [audioEnabled, setAudioEnabled] = useState<boolean>(() => loadSavedAudioEnabled());
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  // Apply chosen font size to root so all rem typography scales smoothly
  useEffect(() => {
    document.documentElement.style.setProperty('--base-font-size', `${textSize}px`);
    try {
      window.localStorage.setItem(STORAGE_TEXT_KEY, String(textSize));
    } catch {
      // Ignore storage errors
    }
  }, [textSize]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_AUDIO_KEY, String(audioEnabled));
    } catch {
      // Ignore storage errors
    }
    if (!audioEnabled) {
      stopSpeech();
    }
  }, [audioEnabled]);

  const announce = (message: string) => {
    setLiveAnnouncement('');
    window.setTimeout(() => {
      setLiveAnnouncement(message);
    }, 30);
  };

  const handleSelectActivity = (activityId: ActivityId) => {
    stopSpeech();
    setScreen({ view: 'activity', activityId, runKey: Date.now() });
    const meta = getActivityMeta(activityId);
    announce(`Atividade aberta: ${meta.title}.`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleGoHome = () => {
    stopSpeech();
    setScreen({ view: 'home' });
    announce('Voltou para a tela inicial do Palavra em Jogo.');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCompleteActivity = (activityId: ActivityId) => {
    stopSpeech();
    setCompletedActivities((prev) => (prev.includes(activityId) ? prev : [...prev, activityId]));
    setScreen({ view: 'complete', activityId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleIncreaseText = () => {
    setTextSize((prev) => {
      const next = stepTextScale(prev, 'up');
      if (next !== prev) {
        announce(`Tamanho do texto aumentado para ${next} pixels.`);
      }
      return next;
    });
  };

  const handleDecreaseText = () => {
    setTextSize((prev) => {
      const next = stepTextScale(prev, 'down');
      if (next !== prev) {
        announce(`Tamanho do texto diminuído para ${next} pixels.`);
      }
      return next;
    });
  };

  const handleToggleAudio = () => {
    setAudioEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeech();
      }
      announce(
        next
          ? 'Áudio ativado. Você pode ouvir palavras e textos nas atividades.'
          : 'Áudio desligado. Todas as atividades continuam disponíveis visualmente.'
      );
      return next;
    });
  };

  const activeActivityId = screen.view === 'home' ? null : screen.activityId;
  const activeTitle = activeActivityId ? getActivityMeta(activeActivityId).title : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F5ED] text-[#263238]">
      {/* Screen-reader live region for navigation and accessibility announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      <AppHeader
        activeActivityId={activeActivityId}
        activeTitle={activeTitle}
        onGoHome={handleGoHome}
        textSize={textSize}
        onIncreaseText={handleIncreaseText}
        onDecreaseText={handleDecreaseText}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
      />

      {screen.view === 'home' && (
        <HomeScreen
          onSelectActivity={handleSelectActivity}
          completedActivities={completedActivities}
        />
      )}

      {screen.view === 'activity' && screen.activityId === 'som-e-letra' && (
        <SoundLetterActivity
          key={screen.runKey}
          audioEnabled={audioEnabled}
          onComplete={() => handleCompleteActivity('som-e-letra')}
          onAnnounce={announce}
        />
      )}

      {screen.view === 'activity' && screen.activityId === 'monte-a-palavra' && (
        <BuildWordActivity
          key={screen.runKey}
          audioEnabled={audioEnabled}
          onComplete={() => handleCompleteActivity('monte-a-palavra')}
          onAnnounce={announce}
        />
      )}

      {screen.view === 'activity' && screen.activityId === 'leitura-cotidiano' && (
        <DailyReadingActivity
          key={screen.runKey}
          audioEnabled={audioEnabled}
          onComplete={() => handleCompleteActivity('leitura-cotidiano')}
          onAnnounce={announce}
        />
      )}

      {screen.view === 'complete' && (
        <CompletionScreen
          activityId={screen.activityId}
          onRepeat={() => handleSelectActivity(screen.activityId)}
          onSelectActivity={handleSelectActivity}
          onGoHome={handleGoHome}
        />
      )}

      <AppFooter />
    </div>
  );
}
