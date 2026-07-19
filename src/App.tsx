import { useState } from 'react';
import { characters } from './data';
import { CharacterProfile } from './components/CharacterProfile';
import { Database, FileCode2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeId, setActiveId] = useState(characters[0].id);
  const activeCharacter = characters.find(c => c.id === activeId)!;

  return (
    <div className="min-h-screen bg-black text-neutral-200 font-sans selection:bg-red-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-neutral-900 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Database className="w-6 h-6 text-red-500" />
            <h1 className="text-lg font-mono font-bold tracking-widest uppercase text-white">
              Sector 4 <span className="text-neutral-500">Archives</span>
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-neutral-500">
            <FileCode2 className="w-4 h-4" />
            <span>CENTRAL ABILITY CONTROL ASSOC.</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto flex flex-col md:flex-row min-h-[calc(100vh-65px)]">
        {/* Navigation Sidebar / Horizontal Scroll on Mobile */}
        <nav className="flex md:flex-col overflow-x-auto md:w-72 shrink-0 p-4 md:p-8 gap-2 border-b md:border-b-0 md:border-r border-neutral-900 scrollbar-hide">
          <div className="hidden md:block mb-6">
            <h2 className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-2">Subjects</h2>
            <div className="h-px w-full bg-neutral-900" />
          </div>
          
          {characters.map((char) => {
            const isActive = activeId === char.id;
            return (
              <button
                key={char.id}
                onClick={() => setActiveId(char.id)}
                className={`relative flex items-center justify-between text-left px-4 py-3 rounded-xl whitespace-nowrap transition-all duration-300 ${
                  isActive 
                    ? 'bg-neutral-900 text-white shadow-lg border border-neutral-800' 
                    : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/50 border border-transparent'
                }`}
              >
                <div className="flex flex-col gap-1 z-10">
                  <span className="font-bold tracking-tight">{char.engName}</span>
                  <span className="text-xs font-mono opacity-60">{char.name}</span>
                </div>
                {isActive && (
                  <motion.div 
                    layoutId="active-indicator"
                    className={`absolute inset-0 rounded-xl border-l-4 ${char.bgColor.replace('bg-', 'border-')} bg-gradient-to-r from-${char.bgColor.replace('bg-', '')}/10 to-transparent`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Content Area */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            <CharacterProfile key={activeId} character={activeCharacter} />
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
