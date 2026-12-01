import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Howl } from 'howler';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { chapters } from '../../data/chapters';
import { audioScripts } from '../../data/audioScripts';
import { useApp } from '../../hooks/useApp';

const RATES = [1, 1.25, 1.5];

export default function AudioPlayer() {
  const { currentSection, setCurrentSection, isMuted, toggleMute } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const [rateIndex, setRateIndex] = useState(0);
  const [progressState, setProgressState] = useState({ track: '', pct: 0 });
  const [showScript, setShowScript] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const howlRef = useRef(null);
  const timerRef = useRef(null);
  const playbackRate = RATES[rateIndex] || 1;

  const activeIndex = Math.max(
    0,
    audioScripts.findIndex((item) => item.sectionId === currentSection)
  );
  const activeTrack = audioScripts[activeIndex] || audioScripts[0];
  const activeChapter = chapters.find((ch) => ch.id === activeTrack.sectionId) || chapters[0];
  const progress = progressState.track === activeTrack.filename ? progressState.pct : 0;

  const stopCurrentSound = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (howlRef.current) {
      howlRef.current.unload();
      howlRef.current = null;
    }
  };

  useEffect(() => {
    stopCurrentSound();

    const sound = new Howl({
      src: [`/audio/${activeTrack.filename}`],
      html5: true,
      mute: isMuted,
      rate: playbackRate,
      onplay: () => {
        setIsPlaying(true);
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
          if (howlRef.current && howlRef.current.playing()) {
            const seek = howlRef.current.seek() || 0;
            const dur = howlRef.current.duration() || 1;
            setProgressState({
              track: activeTrack.filename,
              pct: Math.min(100, (seek / dur) * 100),
            });
          }
        }, 250);
      },
      onpause: () => setIsPlaying(false),
      onstop: () => {
        setIsPlaying(false);
        setProgressState({ track: activeTrack.filename, pct: 0 });
      },
      onend: () => {
        setIsPlaying(false);
        setProgressState({ track: activeTrack.filename, pct: 100 });
      },
    });

    howlRef.current = sound;

    if (hasInteracted && autoSync) {
      sound.play();
    }

    return () => stopCurrentSound();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTrack.filename]);

  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.mute(isMuted);
    }
  }, [isMuted]);

  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.rate(playbackRate);
    }
  }, [playbackRate]);

  const togglePlay = () => {
    if (!howlRef.current) return;
    setHasInteracted(true);
    if (howlRef.current.playing()) {
      howlRef.current.pause();
    } else {
      howlRef.current.play();
    }
  };

  const handleSeek = (e) => {
    if (!howlRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const ratio = rect.width > 0 ? clickX / rect.width : 0;
    const dur = howlRef.current.duration() || activeTrack.duration || 30;
    howlRef.current.seek(ratio * dur);
    setProgressState({ track: activeTrack.filename, pct: ratio * 100 });
  };

  const cycleRate = () => {
    setRateIndex((prev) => (prev + 1) % RATES.length);
  };

  const jumpToTrack = (delta) => {
    const nextIdx = Math.max(0, Math.min(audioScripts.length - 1, activeIndex + delta));
    const target = audioScripts[nextIdx];
    if (!target) return;
    setHasInteracted(true);
    setCurrentSection(target.sectionId);
    document.getElementById(target.sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (minimized) {
    return (
      <div className="fixed bottom-3 right-3 sm:right-5 sm:bottom-5 z-40">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[var(--bg-deep)] text-[var(--text-on-deep)] border border-[var(--border-deep)] shadow-xl">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
            className="tactile-btn w-7 h-7 rounded-full bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>
          <span className="text-[11px] font-semibold pr-1">
            Voice · {String(activeChapter.number).padStart(2, '0')}/12
          </span>
          <button
            type="button"
            onClick={() => setMinimized(false)}
            aria-label="Expand audio guide"
            title="Expand audio guide"
            className="w-7 h-7 rounded-full bg-[var(--bg-deep-soft)] flex items-center justify-center cursor-pointer"
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-2.5 left-2.5 right-2.5 sm:left-auto sm:right-4 sm:bottom-4 z-40 sm:w-[376px]">
      <AnimatePresence>
        {showScript && (
          <motion.div
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-line)] shadow-xl max-h-52 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--border-line)]">
              <span className="text-xs font-bold text-[var(--text-main)]">
                Audio Script — Part {String(activeChapter.number).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setShowScript(false)}
                className="text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                aria-label="Close script"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{activeTrack.script}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-2xl bg-[var(--bg-deep)] text-[var(--text-on-deep)] border border-[var(--border-deep)] shadow-xl overflow-hidden">
        {/* Clickable Seek Bar */}
        <button
          type="button"
          onClick={handleSeek}
          aria-label="Seek narration progress"
          className="block w-full h-2 bg-[var(--bg-deep-soft)] cursor-pointer group relative"
          title="Click anywhere to seek"
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </button>

        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
              className="tactile-btn w-9 h-9 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center shrink-0 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>

            <div className="min-w-0">
              <div className="text-[10px] font-medium opacity-75 truncate">
                Voice Guide · Part {String(activeChapter.number).padStart(2, '0')} of 12
              </div>
              <div className="text-xs sm:text-sm font-bold truncate">{activeChapter.title}</div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => jumpToTrack(-1)}
              disabled={activeIndex === 0}
              className="w-7 h-7 rounded-lg flex items-center justify-center bg-[var(--bg-deep-soft)] disabled:opacity-30 cursor-pointer"
              aria-label="Previous part"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => jumpToTrack(1)}
              disabled={activeIndex === audioScripts.length - 1}
              className="w-7 h-7 rounded-lg flex items-center justify-center bg-[var(--bg-deep-soft)] disabled:opacity-30 cursor-pointer"
              aria-label="Next part"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={cycleRate}
              className="px-1.5 h-7 rounded-lg flex items-center justify-center bg-[var(--bg-deep-soft)] font-mono text-[10px] font-bold cursor-pointer"
              title="Change narration speed"
              aria-label={`Playback speed ${playbackRate}x`}
            >
              {playbackRate}x
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="w-7 h-7 rounded-lg flex items-center justify-center bg-[var(--bg-deep-soft)] cursor-pointer"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setShowScript((s) => !s)}
              className={`w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer ${
                showScript ? 'bg-[var(--accent)] text-[var(--accent-text)]' : 'bg-[var(--bg-deep-soft)]'
              }`}
              aria-label="Toggle script"
              title="Read narration text"
            >
              <FileText className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setAutoSync((a) => !a)}
              className={`hidden sm:inline-flex px-2 h-7 rounded-lg items-center text-[10px] font-semibold cursor-pointer ${
                autoSync
                  ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                  : 'bg-[var(--bg-deep-soft)] opacity-70'
              }`}
              title="Auto-play next part as you scroll"
            >
              Auto
            </button>

            <button
              type="button"
              onClick={() => {
                setShowScript(false);
                setMinimized(true);
              }}
              aria-label="Minimize audio guide"
              title="Minimize audio bar"
              className="w-7 h-7 rounded-lg flex items-center justify-center bg-[var(--bg-deep-soft)] cursor-pointer"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
