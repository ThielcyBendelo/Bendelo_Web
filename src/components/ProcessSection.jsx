import React from "react";
import { motion } from "framer-motion";
import { FaSearch, FaPalette, FaCode, FaRocket, FaChevronRight } from "react-icons/fa";

const steps = [
  {
    icon: <FaSearch />,
    title: "Audit & Stratégie",
    description: "Analyse technique approfondie et définition de l'architecture logicielle pour une base robuste.",
    tag: "Phase 01"
  },
  {
    icon: <FaPalette />,
    title: "Architecture UX/UI",
    description: "Conception centrée utilisateur et prototypage haute fidélité pour une expérience digitale fluide.",
    tag: "Phase 02"
  },
  {
    icon: <FaCode />,
    title: "Ingénierie & Dev",
    description: "Développement full-stack avec focus sur la sécurité, la scalabilité et l'optimisation algorithmique.",
    tag: "Phase 03"
  },
  {
    icon: <FaRocket />,
    title: "QA & Déploiement",
    description: "Tests d'assurance qualité rigoureux et mise en production continue (CI/CD) sécurisée.",
    tag: "Phase 04"
  },
];

function ProcessSection() {
  return (
    <section
  className="py-14 md:py-20 px-0 md:px-6 relative overflow-hidden bg-[#0A1622] border-t border-white/5"
  id="process"
>
  {/* --- GRILLE COMPLÉMENTAIRE MAILLAGE GÉOMÉTRIQUE STRICT --- */}
  <div
    className="absolute inset-0 z-0 opacity-10 pointer-events-none"
    style={{
      backgroundImage: `linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)`,
      backgroundSize: '45px 45px',
      backgroundPosition: 'center top'
    }}
  />

  <div className="max-w-6xl mx-auto relative z-10 w-full">

    {/* --- EN-TÊTE DE SECTION STYLE TERMINAL (COMPACT) --- */}
    <div className="text-center px-5 md:px-0 mb-8 md:mb-10 max-w-3xl mx-auto">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.4em] text-[10px] mb-2.5 block"
      >
        // METHODOLOGIE_AGILE
      </motion.span>

      <h2
        className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 uppercase tracking-tight leading-none"
        style={{ fontFamily: "'Antonio', sans-serif" }}
      >
        MON PROCESSUS <span className="text-[#FF6B35] italic">OPÉRATIONNEL</span>
      </h2>

      <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
        Une approche d&apos;ingénierie structurée et sans compromis pour transformer vos infrastructures logicielles complexes en systèmes hautement disponibles.
      </p>
    </div>

    {/* --- GRILLE DE PROCESSUS RESPONSIVE (COLLÉE & PLEIN ÉCRAN MOBILE) --- */}
    <div className="relative w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 w-full border-t border-l-0 md:border-l border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
            viewport={{ once: true }}
            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
            whileTap={{ scale: 0.99 }}
            className="group relative p-5 sm:p-6 border-b border-r-0 md:border-r border-white/10 transition-colors duration-300 flex flex-col justify-between min-h-[230px] lg:min-h-[260px] w-full rounded-none"
          >
            {/* Effet lueur de fond et ligne inférieure au survol */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6B35]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF6B35] group-hover:w-full transition-all duration-500" />

            <div className="relative z-10">
              {/* En-tête de carte : Icône brute & Phase */}
              <div className="flex justify-between items-center mb-5">
                <div className="text-white text-xl transition-all duration-300 group-hover:text-[#FF6B35] group-hover:scale-110">
                  {step.icon}
                </div>
                <span className="text-[10px] font-mono font-bold text-[#FF6B35] bg-[#FF6B35]/10 border border-[#FF6B35]/20 px-2 py-0.5 tracking-widest rounded-none">
                  {step.tag}
                </span>
              </div>

              {/* Titre de l'étape */}
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white mb-2.5 group-hover:tracking-[0.06em] transition-all duration-300">
                {step.title}
              </h3>

              {/* Description de l'étape */}
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-normal group-hover:text-slate-300 transition-colors duration-300">
                {step.description}
              </p>
            </div>

            {/* Indicateur inférieur de complétion de pipeline */}
            <div className="relative z-10 mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-slate-500 font-mono text-[9px] tracking-widest">
              <span>&gt;_ STEP_READY</span>
              <span className="text-slate-600 group-hover:text-[#FF6B35] group-hover:translate-x-0.5 transition-all duration-300 font-black text-[10px]">
                // OK
              </span>
            </div>

            {/* Connecteur de pipeline posé sur la bordure (Desktop large uniquement) */}
            {idx !== steps.length - 1 && (
              <div className="hidden lg:flex items-center justify-center w-5 h-5 bg-[#0A1622] border border-white/15 absolute -right-2.5 top-1/2 -translate-y-1/2 z-20 text-white/40 text-[9px] pointer-events-none group-hover:border-[#FF6B35] group-hover:text-[#FF6B35] transition-colors">
                <FaChevronRight />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </div>
</section>

  );
}

export default ProcessSection;
