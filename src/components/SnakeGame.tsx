import React from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';
import { Play, RotateCcw } from 'lucide-react';

export const SnakeGame: React.FC = () => {
  const {
    snake,
    food,
    isGameOver,
    isPaused,
    score,
    highScore,
    gridSize,
    resetGame,
    setIsPaused,
  } = useSnakeGame();

  return (
    <div className="raw-border p-6 relative group w-full max-w-md">
      <div className="scan-line" />
      
      <div className="flex justify-between w-full mb-6 border-b-2 border-cyan-glitch pb-2">
        <div className="flex flex-col">
          <span className="text-magenta-glitch text-xs font-pixel mb-1">DATA_FRAGMENTS</span>
          <span className="text-white text-2xl font-pixel">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-cyan-glitch text-xs font-pixel mb-1">MAX_CAPACITY</span>
          <span className="text-white text-2xl font-pixel">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative flex justify-center">
        <div
          className="bg-black border-2 border-magenta-glitch relative overflow-hidden"
          style={{
            width: `${gridSize * 20}px`,
            height: `${gridSize * 20}px`,
          }}
        >
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(to right, #0ff 1px, transparent 1px), linear-gradient(to bottom, #0ff 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          />

          <div
            className="absolute bg-white shadow-[0_0_15px_#f0f] glitch-text"
            data-text="X"
            style={{
              width: '20px',
              height: '20px',
              left: `${food.x * 20}px`,
              top: `${food.y * 20}px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontFamily: 'monospace',
              color: '#f0f',
              fontWeight: 'bold'
            }}
          >
            X
          </div>

          {snake.map((segment, index) => {
            const isHead = index === 0;
            const opacity = Math.max(0.3, 1 - (index / snake.length));
            
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute z-10`}
                style={{
                  width: '20px',
                  height: '20px',
                  left: `${segment.x * 20}px`,
                  top: `${segment.y * 20}px`,
                  backgroundColor: isHead ? '#f0f' : '#0ff',
                  opacity: isHead ? 1 : opacity,
                  border: '1px solid #000',
                  boxShadow: isHead ? '0 0 10px #f0f' : 'none'
                }}
              />
            );
          })}
        </div>

        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-2 border-magenta-glitch m-[2px]">
            {isGameOver ? (
              <>
                <h2 className="text-magenta-glitch text-2xl font-pixel mb-4 glitch-text text-center leading-loose" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
                <p className="text-cyan-glitch mb-8 font-terminal text-xl">ERR_CODE: {score}</p>
                <button
                  onClick={resetGame}
                  className="flex items-center gap-3 px-4 py-2 bg-black text-cyan-glitch border-2 border-cyan-glitch hover:bg-cyan-glitch hover:text-black transition-colors font-pixel text-xs uppercase"
                >
                  <RotateCcw size={16} />
                  REBOOT_SEQ
                </button>
              </>
            ) : (
              <>
                <h2 className="text-cyan-glitch text-2xl font-pixel mb-8 glitch-text text-center leading-loose" data-text="EXECUTION_HALTED">EXECUTION_HALTED</h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="flex items-center gap-3 px-4 py-2 bg-black text-magenta-glitch border-2 border-magenta-glitch hover:bg-magenta-glitch hover:text-black transition-colors font-pixel text-xs uppercase"
                >
                  <Play size={16} />
                  RESUME_OP
                </button>
              </>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-6 text-cyan-glitch/70 text-xs font-pixel flex flex-col gap-2 text-center">
        <span>INPUT: [W,A,S,D] OR [ARROWS]</span>
        <span>INTERRUPT: [SPACE]</span>
      </div>
    </div>
  );
};
