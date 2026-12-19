import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { OWNER_PHOTOS, STUDIO_SONG } from '../data/slidesData';
import { formatAudioTime } from '../utils/presentation';

interface FixedAudioPlayerProps {
  pauseSignal: number;
  onPlayStart: () => void;
}

/**
 * Compact fixed bottom-right audio player playing the user's exact uploaded track
 * with a small real owner portrait thumbnail and accessible playback controls.
 */
export function FixedAudioPlayer({
  pauseSignal,
  onPlayStart,
}: FixedAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTime = () => setCurrentTime(audio.currentTime || 0);
    const handleMeta = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration);
    };
    const handlePlay = () => {
      setIsPlaying(true);
      onPlayStart();
    };
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('loadedmetadata', handleMeta);
    audio.addEventListener('durationchange', handleMeta);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('loadedmetadata', handleMeta);
      audio.removeEventListener('durationchange', handleMeta);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [onPlayStart]);

  useEffect(() => {
    if (pauseSignal <= 0) return;
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
  }, [pauseSignal]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) {
        onPlayStart();
        await audio.play();
      } else {
        audio.pause();
      }
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || duration <= 0) return;
    const nextTime = Number(e.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <aside
      aria-label="Studio background music player"
      className={`player-color-mix fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-6 z-40 sm:w-[392px] rounded-[22px] backdrop-blur-md border px-3.5 py-2.5 flex items-center gap-3 transition-colors duration-300 ${
        isPlaying
          ? 'player-color-mix-playing border-[#3348ff]/70'
          : 'border-white/18'
      }`}
    >
      <audio
        ref={audioRef}
        src={STUDIO_SONG.src}
        preload="metadata"
        loop
        aria-label={STUDIO_SONG.title}
      />

      <div className="relative w-11 h-11 rounded-[12px] overflow-hidden shrink-0 bg-[#070914] border border-white/15">
        <img
          src={OWNER_PHOTOS.studioSeated}
          alt="Alex Shreesh Studio"
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-cover object-[50%_20%] block"
        />
        <div className="photo-edge-blend-studio absolute inset-0" aria-hidden="true" />
      </div>

      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <span className="text-[13px] font-bold text-white leading-tight truncate">
          {STUDIO_SONG.title}
        </span>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 flex items-center h-3">
            <div className="w-full h-[3.5px] rounded-full bg-white/18 overflow-hidden">
              <div
                className="h-full transition-[width] duration-150 ease-linear"
                style={{
                  width: `${progressPct}%`,
                  background:
                    'linear-gradient(90deg, #0019ff 0%, #4d62ff 68%, #f59e0b 100%)',
                }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.5}
              value={Math.min(currentTime, duration > 0 ? duration : 100)}
              onChange={handleSeek}
              aria-label="Seek song position"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          <span className="text-[10px] font-medium text-white/70 tabular-nums shrink-0">
            {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute song' : 'Mute song'}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause song' : 'Play song'}
          className="w-10 h-10 rounded-full bg-[#0019ff] text-white flex items-center justify-center hover:bg-[#1e35ff] active:scale-[0.95] transition-all cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>
      </div>
    </aside>
  );
}
