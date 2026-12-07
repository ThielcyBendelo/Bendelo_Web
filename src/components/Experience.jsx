import React from 'react';
import TestimonialsSection from './TestimonialsSection.jsx';
import { experiences } from '../assets/assets.js';
import {
  FaBriefcase,
  FaBuilding,
  FaHome,
  FaGraduationCap,
  FaLightbulb,
  FaBook,
  FaGlobeAfrica
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const roleIcon = (type) => {
  switch ((type || '').toLowerCase()) {
    case 'impact':
    case 'éveil':
    case 'coaching':
      return <FaLightbulb />;
    case 'auteur':
    case 'publication':
      return <FaBook />;
    case 'mission':
      return <FaGlobeAfrica />;
    case 'internship':
    case 'stage':
      return <FaGraduationCap />;
    case 'remote':
      return <FaHome />;
    default:
      return <FaBriefcase />;
  }
};

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  return (
   <section
  id="experience"
  className="pt-24 py-14 md:py-20 px-0 md:px-6 relative overflow-hidden bg-[#0A1622] border-t border-white/5"
>
  {/* --- MAILLAGE BLUEPRINT GÉOMÉTRIQUE EN ARRIÈRE-PLAN --- */}
  <div
    className="absolute inset-0 z-0 opacity-10 pointer-events-none"
    style={{
      backgroundImage: `linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)`,
      backgroundSize: '45px 45px',
      backgroundPosition: 'center top'
    }}
  />

  <div className="max-w-6xl mx-auto relative z-10 w-full">

    {/* --- EN-TÊTE DE SECTION STYLE REGISTRE (COMPACT) --- */}
    <div className="text-center px-5 md:px-0 mb-8 md:mb-12 max-w-3xl mx-auto">
      <span className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.4em] text-[10px] mb-2.5 block">
        // PARCOURS_&_LEADERSHIP
      </span>
      <h2
        className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 uppercase tracking-tight leading-none"
        style={{ fontFamily: "'Antonio', sans-serif" }}
      >
        TRAJEC<span className="text-[#FF6B35] italic">TOIRE</span>
      </h2>
      <div className="max-w-2xl mx-auto">
        <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed italic">
          &quot;Bâtir des systèmes technologiques robustes, transmettre des architectures de pensée performantes.&quot;
        </p>
      </div>
    </div>

    {/* --- ARCHITECTURE TIMELINE ADAPTATIVE (PLEIN ÉCRAN & COLLÉE SUR MOBILE) --- */}
    <div className="relative w-full z-10 px-0">
      <motion.div
        className="relative w-full py-0 md:py-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={containerVariants}
      >
        {/* Ligne verticale centrale (Visible uniquement sur Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-white/10 z-0" />

        <div className="space-y-0 md:space-y-8 w-full relative z-10 border-t md:border-t-0 border-white/10 divide-y md:divide-y-0 divide-white/10">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative flex flex-col md:flex-row items-stretch md:items-center justify-start md:justify-between md:odd:flex-row-reverse group w-full"
            >
              {/* Point d'ancrage central (Desktop uniquement) */}
              <div
                className="hidden md:flex items-center justify-center w-9 h-9 border bg-[#0A1622] text-slate-400 border-white/15 shrink-0 absolute left-1/2 -translate-x-1/2 z-20 transition-all duration-300 group-hover:text-[#FF6B35] group-hover:border-[#FF6B35]/50 group-hover:scale-110 rounded-none shadow-2xl"
              >
                {roleIcon(exp.type || exp.category)}
              </div>

              {/* Panneau de contenu orthogonal (100% plein écran mobile, 46% desktop) */}
              <div className="w-full md:w-[46%] p-5 sm:p-6 border-x-0 md:border border-white/10 bg-white/[0.02] backdrop-blur-xl transition-colors duration-300 hover:bg-white/[0.04] hover:border-[#FF6B35]/40 flex flex-col justify-between rounded-none shadow-2xl relative overflow-hidden">
                {/* Glow discret et barre orange au survol */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF6B35] group-hover:w-full transition-all duration-500" />

                <div className="relative z-10">
                  {/* En-tête de carte avec icône intégrée sur mobile */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-[10px] uppercase tracking-[0.25em] text-[#FF6B35] mb-1 block">
                        &gt;_ {exp.year}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white mb-1 leading-tight">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
                        <FaBuilding className="text-[#FF6B35] shrink-0" />
                        <span className="truncate">{exp.company}</span>
                      </div>
                    </div>

                    {/* Icône affichée dans le coin supérieur droit sur mobile */}
                    <div className="md:hidden flex items-center justify-center w-8 h-8 border border-white/10 bg-white/5 text-[#FF6B35] text-sm shrink-0">
                      {roleIcon(exp.type || exp.category)}
                    </div>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-normal mb-4 group-hover:text-slate-300 transition-colors">
                    {exp.description}
                  </p>
                </div>

                {/* Badges de technologies au format micro-log */}
                <div className="flex flex-wrap gap-1.5 font-mono text-[9px] relative z-10 mt-auto pt-3 border-t border-white/5">
                  <span className="px-2 py-0.5 border border-[#FF6B35]/30 text-white bg-[#FF6B35] uppercase tracking-widest font-black rounded-none whitespace-nowrap">
                    {exp.type || 'FULL-TIME'}
                  </span>
                  {exp.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 border border-white/10 text-slate-300 bg-white/5 uppercase tracking-wider rounded-none whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Espaceur invisible desktop */}
              <div className="hidden md:block w-[46%]" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>

    {/* --- REGISTRE DE VÉRIFICATION FINAL STYLE TERMINAL (COMPACT & COLLÉ MOBILE) --- */}
    <div className="mt-0 md:mt-12 p-5 sm:p-6 border-y border-x-0 md:border border-white/10 bg-white/[0.015] rounded-none shadow-2xl relative text-center">
      {/* Décoration d'angle technique */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#FF6B35]" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#FF6B35]" />

      <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-slate-500 mb-4">
        // [ ACADEMIC_&_PROFESSIONAL_STANDARDS ]
      </h4>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-8 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-white">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#FF6B35] rounded-none animate-pulse" />
          AWS ARCHITECT
        </span>
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#FF6B35] rounded-none animate-pulse" />
          SCRUM MASTER
        </span>
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#FF6B35] rounded-none animate-pulse" />
          CYBERSECURITY &amp; CLOUD
        </span>
      </div>
    </div>

  </div>
</section>
  );
}
