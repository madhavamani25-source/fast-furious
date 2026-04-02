/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="crt min-h-screen bg-bg-void text-cyan-glitch flex flex-col items-center justify-center p-4 relative overflow-hidden font-terminal selection:bg-magenta-glitch/50">
      <div className="noise" />
      
      <div className="absolute top-4 left-4 text-xs font-pixel opacity-50 animate-pulse">
        SYS.VER: 9.4.2 // STATUS: COMPROMISED
      </div>
      <div className="absolute bottom-4 right-4 text-xs font-pixel opacity-50">
        UPLINK: ESTABLISHED // LATENCY: 0.04ms
      </div>

      <header className="mb-12 flex flex-col items-center gap-4 z-10 screen-tear">
        <div className="flex items-center gap-4">
          <Terminal className="w-12 h-12 text-magenta-glitch drop-shadow-[0_0_15px_#f0f]" />
          <h1 
            className="text-4xl md:text-6xl font-pixel tracking-widest text-white glitch-text uppercase"
            data-text="PROTOCOL: OROBOROS"
          >
            PROTOCOL: OROBOROS
          </h1>
        </div>
        <div className="text-xl tracking-[0.5em] text-cyan-glitch border-b-2 border-magenta-glitch pb-2">
          [ NEURAL_LINK_ACTIVE ]
        </div>
      </header>

      <main className="flex flex-col xl:flex-row items-center justify-center gap-16 w-full max-w-7xl z-10">
        <div className="flex-1 w-full flex justify-center xl:justify-end">
          <SnakeGame />
        </div>
        
        <div className="flex-1 w-full flex justify-center xl:justify-start">
          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}
