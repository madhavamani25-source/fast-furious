import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Cpu } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'SECTOR_7_BREACH',
    artist: 'AI_CORE_ALPHA',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12',
  },
  {
    id: 2,
    title: 'MEMORY_LEAK_DETECTED',
    artist: 'SYS_ADMIN_OVERRIDE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05',
  },
  {
    id: 3,
    title: 'CORRUPTED_SECTOR',
    artist: 'DAEMON_PROCESS',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    playNext();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="raw-border-magenta p-6 w-full max-w-md relative">
      <div className="scan-line" style={{ animationDelay: '1.5s' }} />
      
      <div className="border-b-2 border-magenta-glitch pb-2 mb-6 flex justify-between items-center">
        <span className="text-cyan-glitch font-pixel text-sm">AUDIO_SUBSYSTEM</span>
        <span className="text-magenta-glitch font-pixel text-xs animate-pulse">
          {isPlaying ? 'ACTIVE' : 'STANDBY'}
        </span>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-black border-2 border-cyan-glitch flex items-center justify-center relative overflow-hidden">
            <Cpu className="text-magenta-glitch w-8 h-8" />
            {isPlaying && (
              <div className="absolute inset-0 bg-cyan-glitch/20 animate-pulse mix-blend-screen" />
            )}
          </div>
          
          <div className="flex-1 overflow-hidden">
            <h3 className="text-white font-pixel text-xs truncate mb-2 leading-loose">
              {currentTrack.title}
            </h3>
            <p className="text-magenta-glitch text-xs font-terminal text-xl truncate">
              SRC: {currentTrack.artist}
            </p>
          </div>
          
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-cyan-glitch hover:text-white transition-colors border-2 border-transparent hover:border-cyan-glitch p-2"
          >
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-[10px] font-pixel text-cyan-glitch/70">
            <span>BUFFER_FILL</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div 
            className="h-4 bg-black border-2 border-cyan-glitch cursor-pointer relative overflow-hidden"
            onClick={handleProgressClick}
          >
            <div 
              className="absolute top-0 left-0 h-full bg-magenta-glitch transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
            <div 
              className="absolute inset-0 pointer-events-none opacity-50"
              style={{
                backgroundImage: 'linear-gradient(to right, #000 2px, transparent 2px)',
                backgroundSize: '10px 100%'
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t-2 border-magenta-glitch pt-6">
        <button 
          onClick={playPrev}
          className="p-3 text-cyan-glitch border-2 border-cyan-glitch hover:bg-cyan-glitch hover:text-black transition-colors"
        >
          <SkipBack size={24} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="px-8 py-3 flex items-center justify-center bg-black text-magenta-glitch border-2 border-magenta-glitch hover:bg-magenta-glitch hover:text-black transition-colors font-pixel text-xs"
        >
          {isPlaying ? (
            <span className="flex items-center gap-2"><Pause size={16} /> HALT</span>
          ) : (
            <span className="flex items-center gap-2"><Play size={16} /> EXECUTE</span>
          )}
        </button>
        
        <button 
          onClick={playNext}
          className="p-3 text-cyan-glitch border-2 border-cyan-glitch hover:bg-cyan-glitch hover:text-black transition-colors"
        >
          <SkipForward size={24} />
        </button>
      </div>
    </div>
  );
};
