import { about } from '../assets/assets.js';
import { profile1Image as irbendelo1 } from '../assets/assets.js';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import LazyImage from './LazyImage';
import GoogleMapsSection from './GoogleMapsSection';
import { FaGraduationCap, FaRocket, FaShieldAlt,FaCertificate,  FaExternalLinkAlt, FaUserCheck, FaTerminal, FaBookOpen, FaLightbulb, FaGlobeAfrica, FaQuoteLeft } from 'react-icons/fa';

const easeOut = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.08, ease: easeOut },
  }),
};

const staggerParent = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
};

const credentials = [
  // {
  //   type: "certification",
  //   title: "AWS Certified Solutions Architect",
  //   issuer: "Amazon Web Services (AWS)",
  //   date: "2025",
  //   id: "AUTH-AWS-8290X",
  //   status: "verified",
  //   icon: <FaShieldAlt />
  // },
  // {
  //   type: "certification",
  //   title: "MongoDB Certified Developer Associate",
  //   issuer: "MongoDB Inc.",
  //   date: "2024",
  //   id: "AUTH-MDB-9054Z",
  //   status: "verified",
  //   icon: <FaCertificate />
  // },
  {
    type: "formation",
    title: "Informatique de Gestion",
    issuer: "Institut Supérieur de Statistique ISS",
    date: "2020 - 2023",
    id: "DIPL-GL-243KS",
    status: "completed",
    icon: <FaGraduationCap />
  }
];
 
export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
  <>
    <motion.section
      ref={sectionRef}
      className="relative pt-24 md:pt-24 pb-12 md:pb-16 px-0 md:px-6 border-t border-white/5 bg-[#0A1622] overflow-hidden"
    >
      {/* --- MAILLAGE BLUEPRINT GÉOMÉTRIQUE STRICT EN ARRIÈRE-PLAN --- */}
      <div
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)`,
          backgroundSize: '45px 45px',
          backgroundPosition: 'center top'
        }}
      />

      {/* Lignes de repères géométriques verticales style plan d'ingénierie */}
      <div className="hidden md:grid absolute inset-0 z-10 opacity-10 pointer-events-none grid-cols-4 max-w-6xl mx-auto w-full border-x border-white">
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-20 w-full">

        {/* --- SECTION 1: HERO DUALITÉ (COLLÉE & PLEIN ÉCRAN MOBILE) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch mb-12 md:mb-16 border-y border-x-0 md:border-x border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl">

          {/* Image avec cadre asymétrique technique (5 colonnes) */}
          <motion.div
            className="lg:col-span-5 relative p-3 sm:p-4 flex flex-col justify-center"
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: easeOut }}
          >
            <div className="relative border border-white/10 bg-neutral-900 rounded-none group overflow-hidden">
              {/* Repères angulaires géométriques parfaits */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white z-20 rounded-none transition-all duration-300 group-hover:w-6 group-hover:h-6 group-hover:border-[#FF6B35]" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white z-20 rounded-none transition-all duration-300 group-hover:w-6 group-hover:h-6 group-hover:border-[#FF6B35]" />

              <motion.div style={{ y: yImage }} className="overflow-hidden rounded-none">
                <LazyImage
                  src={irbendelo1}
                  alt="Bendelo Thielcy"
                  className="w-full h-[380px] sm:h-[440px] lg:h-[500px] object-cover grayscale-0 md:grayscale md:group-hover:grayscale-0 transition-all duration-700 rounded-none group-hover:scale-[1.03]"
                />
              </motion.div>

              {/* Indicateur de métrique ancré sans débordement horizontal */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35, duration: 0.45 }}
                className="absolute bottom-0 right-0 z-20 bg-white text-black px-3.5 py-2 border-t border-l border-white/15 font-mono text-[9px] tracking-widest font-black uppercase rounded-none shadow-xl"
              >
                [ENGAGEMENT: 100%]
              </motion.div>
            </div>
          </motion.div>

          {/* Contenu Texte Épuré Haute Visibilité (7 colonnes) */}
          <motion.div
            className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6"
            variants={staggerParent}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div>
              <motion.span
                variants={fadeUp}
                custom={0}
                className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.35em] text-[10px] mb-3 block"
              >
                // SOFTWARE_ENGINEER • ARCHITECT • AUTEUR
              </motion.span>

              <motion.h1
                variants={fadeUp}
                custom={1}
                className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-none mb-5"
                style={{ fontFamily: "'Antonio', sans-serif" }}
              >
                CODER LE FUTUR, <br />
                <span className="text-[#FF6B35] italic inline-block hover:tracking-[0.05em] transition-all duration-500">
                  ÉVEILLER L&apos;AFRIQUE
                </span>
              </motion.h1>

              {/* Bordure latérale aux couleurs de l'architecture d'ingénierie */}
              <motion.div
                variants={fadeUp}
                custom={2}
                className="relative pl-4 sm:pl-5 border-l-2 border-[#FF6B35]/50 hover:border-[#FF6B35] transition-colors duration-500"
              >
                <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed italic">
                  {about}
                </p>
              </motion.div>
            </div>

            {/* Tags atomiques de compétences - Collés style barre système */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="pt-4 border-t border-white/10"
            >
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-0 border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-white/[0.02]">
                {['Software Engineering', 'System Architecture', 'African Leadership', 'Strategic Vision'].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-2 font-mono font-bold text-[9px] sm:text-[10px] text-slate-300 uppercase tracking-wider hover:bg-[#FF6B35]/10 hover:text-[#FF6B35] transition-colors duration-300 cursor-default rounded-none truncate"
                  >
                    &gt;_ {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>

    <section
  className="py-14 md:py-20 px-0 md:px-6 relative overflow-hidden bg-[#0A1622] border-t border-white/5"
  id="credentials"
>
  {/* --- MAILLAGE BLUEPRINT GÉOMÉTRIQUE STRICT EN ARRIÈRE-PLAN --- */}
  <div
    className="absolute inset-0 z-0 opacity-10 pointer-events-none"
    style={{
      backgroundImage: `linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)`,
      backgroundSize: '45px 45px',
      backgroundPosition: 'center top'
    }}
  />

  <div className="max-w-5xl mx-auto relative z-10 w-full">

    {/* --- EN-TÊTE DE SECTION STYLE REGISTRE (COMPACT) --- */}
    <motion.div
      className="text-center px-5 md:px-0 mb-8 md:mb-10 max-w-3xl mx-auto"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: easeOut }}
      viewport={{ once: true, amount: 0.35 }}
    >
      <span className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.4em] text-[10px] mb-2.5 block">
        // ACADEMIC_&amp;_PROFESSIONAL_LEDGER
      </span>

      <h2
        className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 uppercase tracking-tight leading-none"
        style={{ fontFamily: "'Antonio', sans-serif" }}
      >
        CERTIFICATIONS &amp; <span className="text-[#FF6B35] italic">CURSUS</span>
      </h2>

      <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
        Validation des compétences techniques et jalons académiques officiels garantissant l&apos;excellence et la conformité des architectures déployées.
      </p>
    </motion.div>

    {/* --- REGISTRE / TABLEAU DES CERTIFICATIONS RECTILIGNE (COLLÉ & PLEIN ÉCRAN MOBILE) --- */}
    <motion.div
      className="grid grid-cols-1 gap-0 w-full border-y border-x-0 md:border-x border-white/10 divide-y divide-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl"
      variants={staggerParent}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {credentials.map((item, idx) => (
        <motion.div
          key={idx}
          variants={cardReveal}
          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
          whileTap={{ scale: 0.995 }}
          transition={{ duration: 0.2 }}
          className="group relative p-4 sm:p-5 transition-colors duration-300 flex flex-col md:flex-row md:items-center justify-between gap-3.5 md:gap-6 rounded-none overflow-hidden"
        >
          {/* Ligne d'accentuation orange à gauche au survol */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="absolute left-0 top-0 bottom-0 w-0 bg-[#FF6B35] group-hover:w-[3px] transition-all duration-300" />

          {/* Colonne Gauche : Icône, Titre, Émetteur */}
          <div className="flex items-start gap-3.5 sm:gap-4 min-w-0 relative z-10">
            <div className="text-xl sm:text-2xl text-slate-400 group-hover:text-[#FF6B35] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 mt-0.5 shrink-0">
              {item.icon}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-white group-hover:tracking-[0.06em] transition-all duration-300">
                  {item.title}
                </h3>

                {/* Badge de Type de Document Technique */}
                <span className="font-mono font-bold text-[8px] sm:text-[9px] px-2 py-0.5 border border-white/10 text-[#FF6B35] bg-[#FF6B35]/10 uppercase tracking-widest rounded-none">
                  {item.type}
                </span>
              </div>

              <p className="text-xs text-slate-400 font-normal group-hover:text-slate-300 transition-colors duration-300">
                {item.issuer} <span className="mx-1.5 text-white/15">|</span>{' '}
                <span className="font-mono text-[11px] text-slate-500">{item.date}</span>
              </p>
            </div>
          </div>

          {/* Colonne Droite : Signature Métrique et Statut d'Authenticité */}
          <div className="flex items-center justify-between md:justify-end gap-4 pt-2.5 md:pt-0 border-t md:border-t-0 border-white/5 font-mono text-[10px] relative z-10 w-full md:w-auto shrink-0">
            {/* ID de registre */}
            <span className="text-slate-500 uppercase tracking-wider">
              ID: <span className="text-slate-400 font-bold">{item.id}</span>
            </span>

            {/* Badge Statut style Commit Git réussi */}
            <div className="flex items-center gap-3">
              <span
                className={`px-2 py-0.5 border text-[9px] uppercase font-bold tracking-widest rounded-none ${
                  item.status === 'verified'
                    ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                    : 'border-blue-500/30 text-blue-400 bg-blue-500/10'
                }`}
              >
                ● {item.status}
              </span>

              {/* Flèche d'action discrète */}
              <span className="text-slate-500 group-hover:text-[#FF6B35] group-hover:translate-x-0.5 transition-all duration-300">
                <FaExternalLinkAlt className="text-[11px]" />
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>

  </div>
</section>s

                       {/* --- SECTION 2: LES PILIERS RESPONSIVE (COLLÉE & PLEIN ÉCRAN MOBILE) --- */}
<div className="relative w-full z-10 mb-10 md:mb-14">
  <motion.div
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 w-full px-0 border-t border-l-0 sm:border-l border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl"
    variants={staggerParent}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
  >
    {[
      { icon: <FaTerminal />, title: "Tech Architecture", subtitle: "MUAMOKEL AGENCY" },
      { icon: <FaBookOpen />, title: "Plume d'Éveil", subtitle: "Auteur d'ouvrages" },
      { icon: <FaGlobeAfrica />, title: "Impact Continental", subtitle: "Jeunesse Africaine" },
      { icon: <FaUserCheck />, title: "Haute Conscience", subtitle: "Leadership & Vision" }
    ].map((pillar, i) => (
      <motion.div
        key={i}
        variants={cardReveal}
        whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.2 }}
        className="relative p-5 sm:p-6 border-b border-r-0 sm:border-r border-white/10 transition-colors duration-300 flex flex-col justify-between min-h-[155px] sm:min-h-[180px] w-full group rounded-none overflow-hidden"
      >
        {/* Lueur angulaire et ligne orange au survol */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6B35]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF6B35] group-hover:w-full transition-all duration-500" />

        {/* En-tête : Icône + Index sur une ligne pour gagner de la hauteur */}
        <div className="relative z-10 flex items-center justify-between mb-4">
          <div className="text-xl text-slate-400 transition-all duration-300 group-hover:text-[#FF6B35] group-hover:scale-110 group-hover:-rotate-6 shrink-0">
            {pillar.icon}
          </div>
          <span className="font-mono font-bold text-[10px] text-slate-600 group-hover:text-[#FF6B35] transition-colors">
            [0{i + 1}]
          </span>
        </div>

        {/* Titre & Sous-titre */}
        <div className="relative z-10">
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-white mb-1 group-hover:tracking-[0.08em] transition-all duration-300">
            {pillar.title}
          </h3>
          <p className="text-[10px] font-mono font-bold text-[#FF6B35] uppercase tracking-widest">
            // {pillar.subtitle}
          </p>
        </div>
      </motion.div>
    ))}
  </motion.div>
</div>

{/* --- SECTION 3: CTA IMPACT (PANNEAU DE CONTRÔLE COMPACT & PLEIN ÉCRAN MOBILE) --- */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: easeOut }}
  viewport={{ once: true, amount: 0.25 }}
  className="border-y border-x-0 md:border-x border-white/10 bg-white/[0.02] backdrop-blur-xl p-6 sm:p-8 md:p-10 text-center relative overflow-hidden rounded-none shadow-2xl mb-10 md:mb-14 z-10 group"
>
  {/* Lignes de repères intérieures */}
  <div className="absolute top-0 left-0 w-5 h-[2px] bg-[#FF6B35] group-hover:w-8 transition-all duration-500" />
  <div className="absolute top-0 left-0 w-[2px] h-5 bg-[#FF6B35] group-hover:h-8 transition-all duration-500" />
  <div className="absolute bottom-0 right-0 w-5 h-[2px] bg-[#FF6B35] group-hover:w-8 transition-all duration-500" />
  <div className="absolute bottom-0 right-0 w-[2px] h-5 bg-[#FF6B35] group-hover:h-8 transition-all duration-500" />
  <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

  <div className="relative z-10 max-w-3xl mx-auto">
    <span className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.35em] text-[10px] mb-2.5 block">
      // ALIGNEMENT_STRATÉGIQUE
    </span>

    <h2
      className="text-2xl sm:text-3xl md:text-5xl font-black text-white mb-3 tracking-tight uppercase leading-none"
      style={{ fontFamily: "'Antonio', sans-serif" }}
    >
      UNISSONS NOS FORCES POUR <span className="text-[#FF6B35] italic">L&apos;EXCELLENCE</span>
    </h2>

    <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-2xl mx-auto mb-6">
      Que ce soit pour bâtir une infrastructure numérique de classe mondiale ou propulser vos écosystèmes logiciels, collaborons sur vos prochains défis techniques.
    </p>

    {/* Boutons carrés industriels compacts */}
    <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
      <motion.button
        type="button"
        onClick={() => navigate('/projects')}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full sm:w-auto px-6 py-3 border border-white/40 text-white font-black uppercase text-[10px] sm:text-xs tracking-widest hover:bg-white hover:text-black hover:border-white transition-colors duration-300 rounded-none cursor-pointer"
      >
        Voir mes réalisations
      </motion.button>
      <motion.button
        type="button"
        onClick={() => navigate('/contact')}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full sm:w-auto px-6 py-3 bg-white text-black font-black uppercase text-[10px] sm:text-xs tracking-widest hover:bg-[#FF6B35] hover:text-white transition-colors duration-300 rounded-none cursor-pointer"
      >
        Travailler ensemble
      </motion.button>
    </div>
  </div>
</motion.div>

{/* Section d'affichage cartographique */}
<GoogleMapsSection />
</div>
</motion.section>
</>
);
}
