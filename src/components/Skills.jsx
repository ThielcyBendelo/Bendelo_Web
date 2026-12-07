import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaReact, FaNodeJs, FaGitAlt, FaTerminal, FaCode, FaServer, 
  FaTools, FaBrain, FaNetworkWired, FaDatabase, FaFileExcel,
  FaShieldAlt, FaLaptopCode, FaWindows, FaCloud, FaHtml5, FaChartBar, FaCss3Alt
} from 'react-icons/fa';
import { 
  SiJavascript, SiTailwindcss, SiTypescript, SiMongodb, 
  SiDocker, SiPython, SiMysql, SiGithub, SiNetlify, SiSupabase
} from 'react-icons/si';

// Cartographie des icônes sécurisée (Ajout de FaCss3Alt et SiTailwindcss)
const skillIcons = {
  "HTML": FaHtml5,
  "CSS3": FaCss3Alt,
  "Tailwind CSS": SiTailwindcss,
  "JavaScript": SiJavascript, 
  "TypeScript": SiTypescript, 
  "Next.js (React)": FaReact, 
  "Node.js": FaNodeJs, 
  "Python": SiPython, 
  "Express.js": FaServer, 
  "Microsoft SQL Server": FaDatabase, 
  "MySQL": SiMysql, 
  "MongoDB": SiMongodb, 
  "Connexion ADO": FaDatabase, 
  "Microsoft Excel": FaFileExcel, 
  "Power BI": FaChartBar, 
  "Machine Learning": FaBrain, 
  "TCP/IP & VPN": FaNetworkWired, 
  "Tunnels Tailscale": FaNetworkWired, 
  "Kali Linux": FaShieldAlt, 
  "VirtualBox": FaWindows, 
  "Docker": SiDocker, 
  "AWS": FaCloud, 
  "Microsoft Azure": FaWindows, 
  "GitHub / Git": SiGithub, 
  "CI/CD & Vercel": FaCloud, 
  "Render & Hostinger": FaServer,
  "Prompt Engineering": FaBrain, 
  "Supabase": SiSupabase,
  "Netlify, Render & Hostinger": SiNetlify,
  "APIs OpenAI / Claude": FaBrain,
  "GitHub Copilot": FaTerminal
};

const categories = [
  { id: 'all', label: 'Tous', icon: <FaCode /> },
  { id: 'frontend', label: 'Front-End', icon: <FaReact /> },
  { id: 'backend', label: 'Back-End & Data', icon: <FaServer /> },
  { id: 'devops', label: 'Réseau & DevOps', icon: <FaTools /> },
  { id: 'ai', label: 'IA & Productivité', icon: <FaBrain /> },
];

const detailedSkills = [
  // Front-End (HTML, CSS3 et Tailwind CSS intégrés à leur juste place)
  { name: "HTML", category: "frontend", spec: "Structure sémantique, accessibilité & normes WCAG" },
  { name: "CSS3", category: "frontend", spec: "Layouts avancés (Flexbox, Grid), animations & responsive design" },
  { name: "Tailwind CSS", category: "frontend", spec: "Conception utilitaire, systèmes de design atomiques & optimisation JIT" },
  { name: "JavaScript", category: "frontend", spec: "ES6+ / Architecture asynchrone & DOM" },
  { name: "TypeScript", category: "frontend", spec: "Typage strict & Sécurisation globale" },
  { name: "Next.js (React)", category: "frontend", spec: "SSR / App Router / Optimisation" },

  
  // Back-End & Data
  { name: "Node.js", category: "backend", spec: "Runtimes asynchrones scalables" },
  { name: "Python", category: "backend", spec: "Scripts avancés, data structures & ML" },
  { name: "Express.js", category: "backend", spec: "Conception d'APIs REST sécurisées" },
  { name: "Microsoft SQL Server", category: "backend", spec: "SSMS, requêtes complexes & T-SQL" },
  { name: "MySQL", category: "backend", spec: "Gestion de bases de données relationnelles" },
  { name: "MongoDB", category: "backend", spec: "Modélisation NoSQL & Agrégations" },
  { name: "Connexion ADO", category: "backend", spec: "Interopérabilité & Connectivité logicielle" },
  { name: "Microsoft Excel", category: "backend", spec: "Parsing avancé & Modèles macro" },
  { name: "Power BI", category: "backend", spec: "Flux financiers, ETL & Business Intelligence" },
  { name: "Supabase", category: "backend", spec: "PostgreSQL, Auth, Realtime & APIs" },
  { name: "Machine Learning", category: "backend", spec: "Modèles prédictifs & Pipelines de données" },


  // Réseau & DevOps
  { name: "TCP/IP & VPN", category: "devops", spec: "Subnetting CIDR, DNS, routage HTTPS" },
  { name: "Tunnels Tailscale", category: "devops", spec: "Architectures Mesh privées sécurisées" },
  { name: "Kali Linux", category: "devops", spec: "Tests de pénétration & Audit de sécurité" },
  { name: "VirtualBox", category: "devops", spec: "Isolation d'environnements & Sandboxing" },
  { name: "Docker", category: "devops", spec: "Conteneurisation d'applications isolées" },
  { name: "AWS", category: "devops", spec: "Infrastructures cloud Cloud-Native" },
  { name: "Microsoft Azure", category: "devops", spec: "Gestion de services d'entreprise cloud" },
  { name: "GitHub / Git", category: "devops", spec: "Versionnage de code distribué" },
  { name: "CI/CD & Vercel", category: "devops", spec: "Automatisation des déploiements continus" },
  { name: "Render & Hostinger", category: "devops", spec: "Hébergement de services & Gestion DNS" },
  { name: "Netlify, Render & Hostinger", category: "devops", spec: "Déploiement CI/CD, Hébergement & Gestion DNS" },


  // IA
  { name: "Prompt Engineering", category: "ai", spec: "Optimisation contextuelle (GPT-4, Claude)" },
  { name: "APIs OpenAI / Claude", category: "ai", spec: "Intégration d'agents autonomes & LLMs" },
  { name: "GitHub Copilot", category: "ai", spec: "Accélération du cycle de développement pro" },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredSkills = activeTab === 'all'
    ? detailedSkills
    : detailedSkills.filter(skill => skill.category === activeTab);

  return (
  <section
    className="py-14 md:py-20 pt-24 px-0 md:px-6 relative overflow-hidden bg-[#0A1622] border-t border-white/5"
    id="skills"
  >
    {/* --- MAILLAGE GÉOMÉTRIQUE STRICT EN ARRIÈRE-PLAN --- */}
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
      <div className="text-center px-5 md:px-0 mb-6 md:mb-8 max-w-3xl mx-auto">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.4em] text-[10px] mb-2.5 block"
        >
          // TECHNICAL_STACK_LEDGER
        </motion.span>

        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 uppercase tracking-tight leading-none"
          style={{ fontFamily: "'Antonio', sans-serif" }}
        >
          ARSENAL <span className="text-[#FF6B35] italic">COGNITIF</span>
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
          Une fusion de maîtrise technologique avancée et d&apos;intégration d&apos;intelligence artificielle pour bâtir des infrastructures logicielles hautement performantes.
        </p>
      </div>

      {/* --- FILTRES CATÉGORIES (ONGLETS COLLÉS & PLEIN ÉCRAN MOBILE) --- */}
      <div className="flex justify-center mb-0 md:mb-6 px-0 w-full">
        <div
          role="tablist"
          aria-label="Catégories de compétences"
          className="inline-flex flex-nowrap items-center gap-0 w-full md:w-auto max-w-full overflow-x-auto overscroll-x-contain border-t border-b-0 md:border-b md:border-x border-white/10 divide-x divide-white/10 bg-white/[0.02] backdrop-blur-xl [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x"
        >
          {categories.map((cat) => {
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(cat.id)}
                className={`relative shrink-0 whitespace-nowrap flex-1 md:flex-initial inline-flex items-center justify-center gap-2 rounded-none px-4 sm:px-5 py-3 font-mono font-bold uppercase text-[10px] tracking-widest transition-colors duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FF6B35]/15 text-white'
                    : 'bg-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {isSelected && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF6B35]" />
                )}
                <span className={`transition-colors duration-300 ${isSelected ? 'text-[#FF6B35]' : 'text-slate-500'}`}>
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 w-full px-0 border-t border-l-0 md:border-l border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = skillIcons[skill.name] || FaTerminal;

              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
                  whileTap={{ scale: 0.995 }}
                  className="group relative p-4 sm:p-5 border-b border-r-0 md:border-r border-white/10 transition-colors duration-300 flex flex-col justify-between rounded-none overflow-hidden min-h-[115px] w-full"
                >
                  {/* Lueur angulaire et barre orange au survol */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6B35]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF6B35] group-hover:w-full transition-all duration-500" />

                  <div className="flex items-start gap-3.5 relative z-10">
                    <div className="text-xl text-slate-400 group-hover:text-[#FF6B35] group-hover:scale-110 transition-all duration-300 mt-0.5 shrink-0">
                      <Icon />
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className="font-bold text-sm sm:text-base uppercase tracking-wider text-white truncate block mb-0.5">
                        {skill.name}
                      </span>

                      <p className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.15em] text-[9px] block leading-snug">
                        &gt;_ {skill.spec}
                      </p>
                    </div>
                  </div>

                  {/* Tag system de bas de carte compact */}
                  <div className="mt-3 pt-2.5 border-t border-white/5 flex justify-between items-center font-mono font-bold text-[9px] text-slate-500 group-hover:text-[#FF6B35] transition-colors relative z-10">
                    <span className="text-[8px] opacity-50 uppercase tracking-widest">Node_Status</span>
                    <span>[{skill.category.toUpperCase()}_NODE]</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* --- STATUT DE VEILLE TECHNIQUE STYLE CONSOLE (COLLÉ MOBILE) --- */}
      <div className="mt-0 md:mt-6 py-3.5 px-5 border-b border-x-0 md:border border-white/10 bg-white/[0.01] text-center font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-slate-400 uppercase">
        <p className="flex items-center justify-center gap-2.5">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-none animate-pulse shrink-0" />
          <span>[sys_log]: pipeline_status_ok • veille_technologique_active_24/7</span>
        </p>
      </div>

    </div>
  </section>
);
}