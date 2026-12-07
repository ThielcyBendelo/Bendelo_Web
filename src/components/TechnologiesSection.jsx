import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaReact, FaNodeJs, FaDocker, FaCode, FaServer, FaTools, FaBrain, 
  FaNetworkWired, FaDatabase, FaFileExcel, FaShieldAlt, FaLaptopCode, 
  FaWindows, FaCloud, FaHtml5, FaChartBar, FaTerminal, FaRoute, 
} from 'react-icons/fa';
import { 
  SiJavascript, SiTailwindcss, SiTypescript, SiMongodb, 
  SiPython, SiMysql, SiGithub, SiOpenai , SiSupabase, SiNetlify
} from 'react-icons/si';

const technologies = [
  // --- PÔLE 1 : FRONT-END & FRAMEWORKS ---
  {
    name: 'JavaScript / TypeScript',
    icon: <SiTypescript />,
    description: 'Typage strict, programmation asynchrone avancée et sécurisation globale des flux logiques.',
    level: 'Expert / Lead',
  },
  {
    name: 'Next.js (React Stack)',
    icon: <FaReact />,
    description: 'Rendu côté serveur (SSR), App Router hybride et optimisation chirurgicale du Virtual DOM.',
    level: 'Expert / Architect',
  },
  {
    name: 'Supabase',
    icon: <SiSupabase />,
    description: 'Architecture Backend-as-a-Service sur PostgreSQL avec authentification sécurisée, politiques RLS et APIs temps réel.',
    level: 'Advanced / Senior',
  },
  {
    name: 'Netlify',
    icon: <SiNetlify />,
    description: 'Déploiement continu automatisé (CI/CD), hébergement haute disponibilité sur CDN global et fonctions Edge.',
    level: 'Advanced / Senior',
  },


  // --- PÔLE 2 : BACK-END, DATA & LOGICIELS COMPTABLES ---
  {
    name: 'Node.js / Express.js',
    icon: <FaNodeJs />,
    description: 'Développement de microservices asynchrones distribués et d\'APIs REST d\'entreprise sécurisées.',
    level: 'Expert / Architect',
  },
  {
    name: 'Python Runtime',
    icon: <SiPython />,
    description: 'Ingénierie de données, algorithmique avancée, scripts automatisés et Machine Learning.',
    level: 'Expert / Data',
  },
  {
    name: 'Enterprise Databases',
    icon: <FaDatabase />,
    description: 'Maîtrise de Microsoft SQL Server (SSMS), requêtes complexes, MySQL relationnel et MongoDB NoSQL.',
    level: 'Senior DBA',
  },
  {
    name: 'FinTech Analytics & BI',
    icon: <FaChartBar />,
    description: 'Interfaçage ADO, parsing avancés Excel et flux décisionnels Power BI pour reporting financier.',
    level: 'Senior Data Analyst',
  },

  // --- PÔLE 3 : RÉSEAU, SÉCURITÉ & DEVOPS ---
  {
    name: 'Secured Mesh Networks',
    icon: <FaNetworkWired />,
    description: 'Architecture réseau privée, protocoles TCP/UDP, subnetting CIDR, DNS et Tunnels Tailscale.',
    level: 'Senior Specialist',
  },
  {
    name: 'Systems & Cyber Audit',
    icon: <FaShieldAlt />,
    description: 'Tests de pénétration sous Kali Linux et virtualisation d\'environnements isolés via VirtualBox.',
    level: 'Security Lead',
  },
  {
    name: 'Docker & Multi-Cloud',
    icon: <FaDocker />,
    description: 'Conteneurisation d\'applications, orchestration et déploiement d\'infrastructures sous AWS et Azure.',
    level: 'Senior DevOps',
  },
  {
    name: 'CI/CD Pipelines',
    icon: <FaCloud />,
    description: 'Automatisation des workflows de build avec GitHub Actions, Vercel, Render et Hostinger.',
    level: 'DevOps / Architect',
  },

  // --- PÔLE 4 : INTELLIGENCE ARTIFICIELLE & PRODUCTIVITÉ ---
  {
    name: 'Prompt Engineering',
    icon: <FaBrain />,
    description: 'Optimisation contextuelle systématique de prompts pour les grands modèles de langage (GPT-4, Claude, Gemini).',
    level: 'AI Engineer',
  },
  {
    name: 'AI Agents & Autonomy',
    icon: <SiOpenai />,
    description: 'Intégration d\'APIs cognitives (OpenAI, Anthropic) et exploitation d\'assistants comme GitHub Copilot.',
    level: 'AI Lead / Implementer',
  }
];

function TechSection() {
  // Duplication du tableau pour créer l'illusion du défilement infini et fluide sans coupure
  const duplicatedTech = [...technologies, ...technologies];

  return (
    <section
  className="py-14 md:py-20 relative overflow-hidden bg-[#0A1622] border-t border-white/5"
  id="tech-stack"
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

  {/* --- EN-TÊTE DE SECTION LOG TERMINAL (COMPACT) --- */}
  <div className="max-w-3xl mx-auto px-5 sm:px-6 relative z-10 w-full text-center mb-8 md:mb-10">
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.4em] text-[10px] mb-2.5 block"
    >
      // STACK_TECHNOLOGIQUE
    </motion.span>

    <h2
      className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 uppercase tracking-tight leading-none"
      style={{ fontFamily: "'Antonio', sans-serif" }}
    >
      MAÎTRISE <span className="text-[#FF6B35] italic">FULL-STACK</span>
    </h2>

    <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
      Une infrastructure d&apos;outils avancés mariant ingénierie logicielle robuste, expertise réseau DevOps et intégration d&apos;écosystèmes d&apos;Intelligence Artificielle.
    </p>
  </div>

  {/* --- GRILLE DE COMPOSANTS RESPONSIVE (COLLÉE & PLEIN ÉCRAN MOBILE) --- */}
  <div className="relative w-full z-10 max-w-6xl mx-auto px-0 sm:px-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 w-full border-t border-l-0 sm:border-l border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl">
      {duplicatedTech.map((tech, idx) => (
        <motion.div
          key={idx}
          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
          whileTap={{ scale: 0.99 }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35, delay: (idx % 3) * 0.08 }}
          className="group relative p-5 sm:p-6 border-b border-r-0 sm:border-r border-white/10 transition-colors duration-300 flex flex-col justify-between min-h-[200px] sm:min-h-[220px] w-full rounded-none overflow-hidden"
        >
          {/* Micro-lueur angulaire et ligne orange au survol */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6B35]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF6B35] group-hover:w-full transition-all duration-500" />

          <div className="relative z-10">
            {/* En-tête de carte : Icône monochrome & Niveau */}
            <div className="flex justify-between items-center mb-4">
              <div className="text-2xl text-slate-400 transition-all duration-300 group-hover:text-[#FF6B35] group-hover:scale-110">
                {tech.icon}
              </div>

              {/* Badge de niveau type log système strict */}
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 border border-white/10 text-[#FF6B35] bg-[#FF6B35]/5 rounded-none whitespace-nowrap">
                // {tech.level}
              </span>
            </div>

            {/* Titre de la technologie */}
            <h3 className="text-base font-bold uppercase tracking-wider text-white mb-2 group-hover:tracking-[0.06em] transition-all duration-300">
              {tech.name}
            </h3>

            {/* Description en gris technique */}
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-normal group-hover:text-slate-300 transition-colors duration-300">
              {tech.description}
            </p>
          </div>

          {/* Statut d'état bas de carte et repère géométrique */}
          <div className="relative z-10 mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-slate-600 group-hover:text-[#FF6B35] transition-colors duration-300 font-mono text-[9px] tracking-widest uppercase">
            <span>&gt;_ NODE_STATUS</span>
            <span className="font-bold text-[10px]">
              [READY_NODE]
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

  );
}

export default TechSection;
