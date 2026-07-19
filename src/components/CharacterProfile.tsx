import { Character } from '../types';
import { Shield, Swords, Heart, Fingerprint, Calendar, Ruler, User } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  character: Character;
}

export function CharacterProfile({ character }: Props) {
  return (
    <motion.div
      key={character.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-8 w-full max-w-5xl mx-auto"
    >
      {/* Header Info */}
      <div className="flex flex-col gap-2">
        <div className="flex items-end gap-4">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase">
            {character.engName}
          </h1>
          <span className={`text-2xl md:text-3xl font-bold tracking-tight ${character.themeColor}`}>
            {character.name}
          </span>
        </div>
        <p className="text-neutral-400 font-mono text-sm">
          // SUBJECT_ID: {character.id.toUpperCase()} // STATUS: ACTIVE
        </p>
      </div>

      {/* Main Video Embed */}
      <div className="w-full aspect-video bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 relative group">
        <div className={`absolute inset-0 opacity-10 bg-gradient-to-tr from-transparent to-${character.bgColor} pointer-events-none transition-opacity duration-500 group-hover:opacity-20`} />
        <iframe
          src={`https://www.youtube.com/embed/${character.youtubeId}?autoplay=0&rel=0`}
          title={`${character.engName} MV`}
          className="w-full h-full relative z-10"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Basic Stats */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-5 flex flex-col gap-4">
          <h3 className="text-neutral-300 font-mono text-xs uppercase tracking-widest border-b border-neutral-800 pb-2">
            Subject Metrics
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <User className="w-5 h-5 text-neutral-500" />
              <span className="text-neutral-200">{character.age}세 / {character.gender}</span>
            </li>
            <li className="flex items-center gap-3">
              <Ruler className="w-5 h-5 text-neutral-500" />
              <span className="text-neutral-200">{character.height}</span>
            </li>
            {character.birthday && (
              <li className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-neutral-500" />
                <span className="text-neutral-200">{character.birthday}</span>
              </li>
            )}
            <li className="flex items-center gap-3">
              <Fingerprint className="w-5 h-5 text-neutral-500" />
              <span className="text-neutral-200">{character.mbti}</span>
            </li>
          </ul>
        </div>

        {/* Combat Profile */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-5 flex flex-col gap-4">
          <h3 className="text-neutral-300 font-mono text-xs uppercase tracking-widest border-b border-neutral-800 pb-2">
            Combat Profile
          </h3>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <Shield className="w-5 h-5 text-neutral-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-neutral-400 text-xs uppercase">Position</span>
                <span className="text-neutral-200">{character.position}</span>
              </div>
            </li>
            <li className="flex gap-3">
              <Swords className="w-5 h-5 text-neutral-500 shrink-0" />
              <div className="flex flex-col">
                <span className="text-neutral-400 text-xs uppercase">Abilities</span>
                <span className="text-neutral-200">{character.abilities}</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Appearance */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-5 flex flex-col gap-4">
          <h3 className="text-neutral-300 font-mono text-xs uppercase tracking-widest border-b border-neutral-800 pb-2">
            Appearance & Gear
          </h3>
          <p className="text-neutral-200 text-sm leading-relaxed">
            <span className="text-neutral-400 block mb-1">외모:</span>
            {character.appearance}
          </p>
          <p className="text-neutral-200 text-sm leading-relaxed mt-2">
            <span className="text-neutral-400 block mb-1">선호 복장:</span>
            {character.outfit}
          </p>
        </div>
      </div>

      {/* Deep Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Psychological Profile */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-5 flex flex-col gap-4">
          <h3 className="text-neutral-300 font-mono text-xs uppercase tracking-widest border-b border-neutral-800 pb-2 flex justify-between items-center">
            Psychological Profile
            <span className={character.themeColor}>[CLASSIFIED]</span>
          </h3>
          <div className="mb-2">
            <p className="text-xs text-neutral-500 font-mono mb-2">KEYWORDS:</p>
            <p className="text-neutral-300 text-sm">{character.keywords}</p>
          </div>
          <ul className="space-y-2 text-sm text-neutral-200 list-disc pl-4 marker:text-neutral-600">
            {character.features.map((feature, idx) => (
              <li key={idx} className="leading-relaxed">{feature}</li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-neutral-800/50 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-green-500/70 font-mono mb-1">LIKES:</p>
              <p className="text-neutral-300 text-sm">{character.likes}</p>
            </div>
            <div>
              <p className="text-xs text-red-500/70 font-mono mb-1">DISLIKES:</p>
              <p className="text-neutral-300 text-sm">{character.dislikes}</p>
            </div>
          </div>
        </div>

        {/* Background History */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-5 flex flex-col gap-4">
          <h3 className="text-neutral-300 font-mono text-xs uppercase tracking-widest border-b border-neutral-800 pb-2 flex justify-between items-center">
            Background History
            <Heart className="w-4 h-4 text-neutral-600" />
          </h3>
          <ul className="space-y-4 text-sm text-neutral-200 relative before:absolute before:inset-y-0 before:left-[7px] before:w-px before:bg-neutral-800 pl-6">
            {character.past.map((event, idx) => (
              <li key={idx} className="relative">
                <span className="absolute -left-[28px] top-1.5 w-2 h-2 rounded-full bg-neutral-700 border-2 border-neutral-900" />
                <span className="leading-relaxed block">{event}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
