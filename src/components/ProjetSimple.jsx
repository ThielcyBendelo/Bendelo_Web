import React, { useState, useEffect } from 'react';
import { projects } from '../assets/assets.js';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaGlobe,
  FaMobileAlt,
  FaLayerGroup,
  FaExpandAlt,
  FaTimes,
} from 'react-icons/fa';

// Définition des catégories de filtrage
const categories = [
  { id: 'all', label: 'Tous', icon: <FaLayerGroup /> },
  { id: 'web', label: 'Tech & Web', icon: <FaGlobe /> },
  { id: 'mobile', label: 'Mobile', icon: <FaMobileAlt /> },
];

export default function ProjetSimple() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  // Filtrage des projets
  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.categorie?.toLowerCase() === activeFilter);

      useEffect(() => {
  document.body.style.overflow = selectedProject ? 'hidden' : 'unset';
  return () => { document.body.style.overflow = 'unset'; };
}, [selectedProject]);


  return (
    <section
      id="projects"
      className="py-24 px-6 relative overflow-hidden bg-[#0A1622] border-t border-white/5 text-white"
    >
      {/* --- MAILLAGE BLUEPRINT GÉOMÉTRIQUE EN ARRIÈRE-PLAN --- */}
      <div
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)`,
          backgroundSize: '45px 45px',
          backgroundPosition: 'center top',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10 w-full">

  {/* --- EN-TÊTE DE SECTION (COMPACT) --- */}
  <div className="text-center px-5 md:px-0 mb-6 md:mb-8 max-w-3xl mx-auto">
    <span className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.4em] text-[10px] mb-2.5 block">
      // DIGITAL_SYSTEMS_&_SOFTWARE_ARCHITECTURE
    </span>

    <h2
      className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 uppercase tracking-tight leading-none"
      style={{ fontFamily: "'Antonio', sans-serif" }}
    >
      IMPACT <span className="text-[#FF6B35] italic">GLOBAL</span>
    </h2>

    <div className="max-w-2xl mx-auto space-y-3">
      <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed">
        Découvrez mes réalisations : des architectures logicielles robustes, plateformes métiers et solutions digitales sur-mesure conçues pour la performance des entreprises.
      </p>

      <div className="flex justify-center items-center gap-3 pt-1 font-mono text-[9px] text-slate-500 tracking-widest uppercase">
        <div className="h-[1px] w-6 bg-white/15" />
        <span>Architecture • Scalabilité • Innovation</span>
        <div className="h-[1px] w-6 bg-white/15" />
      </div>
    </div>
  </div>

  {/* --- FILTRES CATÉGORIES (ONGLETS ARCHITECTURAUX COLLÉS & PLEIN ÉCRAN MOBILE) --- */}
  <div className="flex justify-center mb-0 px-0">
    <div
      role="tablist"
      aria-label="Catégories de projets"
      className="inline-flex flex-nowrap items-center gap-0 w-full md:w-auto max-w-full overflow-x-auto overscroll-x-contain border-t border-b-0 md:border-b md:border-x border-white/10 divide-x divide-white/10 bg-white/[0.02] backdrop-blur-xl [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x"
    >
      {categories.map((cat) => {
        const isSelected = activeFilter === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => setActiveFilter(cat.id)}
            className={`relative shrink-0 whitespace-nowrap flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 font-mono font-bold uppercase text-[10px] tracking-widest transition-all duration-300 ${
              isSelected
                ? 'bg-[#FF6B35]/15 text-white'
                : 'bg-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
            }`}
          >
            {/* Ligne active orange en bas de l'onglet sélectionné */}
            {isSelected && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF6B35]" />
            )}
            <span className={isSelected ? 'text-[#FF6B35]' : 'text-slate-500'}>
              {cat.icon}
            </span>
            {cat.label}
          </button>
        );
      })}
    </div>
  </div>


       {/* --- GRILLE DE COMPOSANTS RESPONSIVE (COLLÉE & PLEIN ÉCRAN MOBILE) --- */}
<div className="relative w-full z-10">
  <motion.div
    layout
    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 w-full mt-6 md:mt-8 px-0 border-t border-l-0 md:border-l border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl"
  >
    <AnimatePresence mode="popLayout">
      {filteredProjects.map((projet) => (
        <motion.div
          layout
          key={projet.titre}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
          whileTap={{ scale: 0.995 }}
          className="group relative border-b border-r-0 md:border-r border-white/10 transition-colors duration-300 flex flex-col h-full rounded-none w-full overflow-hidden"
        >
          {/* Ligne d'accentuation orange au survol */}
          <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF6B35] group-hover:w-full transition-all duration-500 z-20" />

          {/* Zone Média / Image avec Grayscale et Cache Technique */}
          <div
            onClick={() => setSelectedProject(projet)}
            className="relative h-44 sm:h-48 overflow-hidden border-b border-white/10 grayscale-0 md:grayscale md:group-hover:grayscale-0 transition-all duration-500 bg-neutral-950 rounded-none flex-shrink-0 cursor-pointer"
          >
            <img
              src={projet.image}
              alt={projet.titre}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 rounded-none"
              loading="lazy"
            />

            {/* Badge tactile visible sur mobile pour ouvrir la modale détails */}
            <div className="md:hidden absolute bottom-2 right-2 bg-black/80 backdrop-blur-md border border-white/15 px-2.5 py-1 flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase tracking-widest text-white">
              <FaExpandAlt className="text-[#FF6B35] text-[10px]" />
              <span>Inspecter</span>
            </div>

            {/* Actions au survol Desktop */}
            <div className="hidden md:flex absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center gap-2.5 z-20 rounded-none">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(projet);
                }}
                className="flex items-center gap-2 px-4 py-2.5 bg-white text-black hover:bg-[#FF6B35] hover:text-white font-mono text-[10px] font-black uppercase tracking-widest transition-colors rounded-none shadow-lg cursor-pointer"
                title="Voir la photo entière et les détails"
              >
                <FaExpandAlt className="text-xs" />
                <span>Détails</span>
              </button>

              <a
                href={projet.lienGithub}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2.5 border border-white text-white hover:bg-white hover:text-black transition-colors rounded-none"
                title="Voir le code source"
              >
                <FaGithub className="text-sm" />
              </a>
            </div>
          </div>

          {/* Contenu textuel Haute Visibilité (Compact) */}
          <div className="p-5 flex flex-col justify-between flex-grow relative z-10">
            <div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white mb-2 group-hover:tracking-[0.06em] transition-all duration-300">
                {projet.titre}
              </h3>

              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-normal mb-4 group-hover:text-slate-300 transition-colors">
                {projet.description}
              </p>

              {/* Tags au format micro-log de commit Git */}
              <div className="flex flex-wrap gap-1 font-mono text-[9px] mb-4">
                {projet.technologies?.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 border border-white/10 text-[#FF6B35] bg-[#FF6B35]/5 uppercase tracking-wider rounded-none whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bouton d'action intégré - Compact et net */}
            <div className="pt-3.5 border-t border-white/5 mt-auto flex items-center gap-2">
              <a
                href={projet.lienDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 bg-white text-black font-black uppercase text-center text-[10px] tracking-widest hover:bg-[#FF6B35] hover:text-white transition-all duration-300 rounded-none"
              >
                Démo Live
              </a>

              {/* Lien GitHub accessible directement sur mobile */}
              <a
                href={projet.lienGithub}
                target="_blank"
                rel="noreferrer"
                className="md:hidden py-2.5 px-3 border border-white/20 text-white hover:border-[#FF6B35] hover:text-[#FF6B35] transition-colors rounded-none"
                title="Code source GitHub"
              >
                <FaGithub className="text-sm" />
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </AnimatePresence>
  </motion.div>
</div>
</div>
         {/* --- MODALE D'INSPECTION PLEIN ÉCRAN (AU-DESSUS DE LA NAVBAR VIA PORTAL) --- */}
{typeof document !== 'undefined' &&
  createPortal(
    <AnimatePresence>
      {selectedProject && (
        <div className="fixed inset-0 z-[99999] flex flex-col w-screen h-[100dvh] bg-[#0A1622]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="relative w-full h-full flex flex-col bg-[#0A1622] rounded-none overflow-hidden"
          >
            {/* Barre supérieure technique fixe (au-dessus de la Navbar) */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#0E243A] border-b border-white/15 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 bg-[#FF6B35] animate-pulse rounded-none shrink-0" />
                <span className="font-mono text-[10px] sm:text-xs font-black tracking-[0.2em] text-white uppercase truncate">
                  SYS_INSPECT // SPÉCIFICATIONS_PROJET
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="w-9 h-9 border border-white/20 bg-white/10 flex items-center justify-center text-white hover:bg-[#FF6B35] hover:border-[#FF6B35] transition-colors rounded-none cursor-pointer shrink-0"
                aria-label="Fermer"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>

            {/* Contenu défilable */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="max-w-5xl mx-auto px-0 md:px-6 py-0 md:py-6 space-y-6">
                
                {/* Affichage de l'image ENTIÈRE */}
                <div className="w-full bg-neutral-950 border-b md:border border-white/10 flex items-center justify-center overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.titre}
                    className="w-full max-h-[45vh] sm:max-h-[52vh] object-contain"
                  />
                </div>

                {/* Détails et Architecture */}
                <div className="px-5 md:px-0 pb-8 space-y-5">
                  <div>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-wider text-white mb-2">
                      {selectedProject.titre}
                    </h2>
                    <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Liste des fonctionnalités réalisées (Grille collée) */}
                  {selectedProject.fonctionnalites && selectedProject.fonctionnalites.length > 0 && (
                    <div className="border-t border-white/10 pt-5">
                      <h4 className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B35] mb-3">
                        &gt; Fonctionnalités &amp; Architecture Clés :
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l-0 md:border-l border-white/10 bg-white/[0.02]">
                        {selectedProject.fonctionnalites.map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 p-3 border-b border-r-0 md:border-r border-white/10 text-xs sm:text-sm text-slate-300"
                          >
                            <span className="text-[#FF6B35] font-mono font-bold text-xs mt-0.5 shrink-0">
                              [+]
                            </span>
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Stack Technique */}
                  <div className="border-t border-white/10 pt-5">
                    <h4 className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-2.5">
                      Stack Technique Déployée :
                    </h4>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {selectedProject.technologies?.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 border border-[#FF6B35]/30 text-[#FF6B35] bg-[#FF6B35]/10 uppercase tracking-wider rounded-none"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Barre d'actions fixe en bas de l'écran */}
            <div className="p-3 sm:px-6 sm:py-4 bg-[#071019] border-t border-white/10 shrink-0">
              <div className="max-w-5xl mx-auto grid grid-cols-2 sm:flex sm:justify-end gap-2.5">
                <a
                  href={selectedProject.lienGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-3 border border-white/20 text-white font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest hover:border-white hover:bg-white/5 transition-colors rounded-none"
                >
                  <FaGithub /> <span>Code Source</span>
                </a>
                <a
                  href={selectedProject.lienDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 sm:px-8 py-3 bg-white text-black font-black text-[10px] sm:text-xs uppercase tracking-widest hover:bg-[#FF6B35] hover:text-white transition-colors rounded-none"
                >
                  <FaExternalLinkAlt /> <span>Démo Live</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )}
 </section>
  );
}
