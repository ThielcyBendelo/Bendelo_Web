import React from "react";
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function GoogleMapsSection() {
  return (
   <section
  className="py-14 md:py-20 px-0 md:px-6 relative overflow-hidden bg-[#0A1622] border-t border-white/5"
  id="localisation"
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

    {/* --- EN-TÊTE DE SECTION STYLE HUB (COMPACT) --- */}
    <div className="text-center px-5 md:px-0 mb-8 md:mb-10 max-w-3xl mx-auto">
      <span className="text-[#FF6B35] font-mono font-bold uppercase tracking-[0.4em] text-[10px] mb-2.5 block">
        // GLOBAL_PRESENCE_/_LOCAL_HUB
      </span>

      <h2
        className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 uppercase tracking-tight leading-none"
        style={{ fontFamily: "'Antonio', sans-serif" }}
      >
        ANCRAGE <span className="text-[#FF6B35] italic">STRATÉGIQUE</span>
      </h2>

      <div className="max-w-2xl mx-auto space-y-3">
        <p className="text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed">
          Opérant depuis le cœur de Kinshasa, je déploie des écosystèmes technologiques résilients pour des partenaires panafricains et globaux.
        </p>

        <div className="flex justify-center items-center gap-3 pt-1 font-mono text-[9px] text-slate-500 tracking-wider uppercase">
          <div className="h-[1px] w-6 bg-white/15" />
          <span>CONNECTIVITÉ FIBRE • SERVEURS LOCALISÉS • SUPPORT 24/7</span>
          <div className="h-[1px] w-6 bg-white/15" />
        </div>
      </div>
    </div>

    {/* --- CONTENEUR CARTE + LOGS TECHNIQUES (COLLÉ & PLEIN ÉCRAN MOBILE) --- */}
    <div className="grid md:grid-cols-3 gap-0 items-stretch w-full border-y border-x-0 md:border-x border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-white/[0.02] backdrop-blur-xl shadow-2xl">

      {/* Colonne Fiches de Données (1 colonne, blocs soudés) */}
      <div className="md:col-span-1 order-2 md:order-1 w-full flex flex-col justify-between divide-y divide-white/10">
        {[
          { icon: <FaMapMarkerAlt />, label: "Adresse", value: "Av. Kimwenza A/A25, Kalamu, Kinshasa, RDC" },
          { icon: <FaPhoneAlt />, label: "Téléphone", value: "+243 82 90 54 350" },
          { icon: <FaEnvelope />, label: "Email", value: "bendelothielcy@gmail.com" }
        ].map((info, idx) => (
          <div
            key={idx}
            className="group relative p-5 flex-1 flex flex-col justify-center transition-colors duration-300 hover:bg-white/[0.04] rounded-none"
          >
            {/* Micro-lueur et barre orange au survol */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute left-0 top-0 bottom-0 w-0 bg-[#FF6B35] group-hover:w-[2px] transition-all duration-300" />

            <div className="flex items-center gap-2.5 mb-1.5 text-white relative z-10">
              <span className="text-slate-400 group-hover:text-[#FF6B35] transition-colors duration-300 text-xs">
                {info.icon}
              </span>
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#FF6B35]">
                // [ {info.label.toLowerCase()} ]
              </span>
            </div>
            <div className="text-xs sm:text-sm text-slate-300 font-medium tracking-wide pl-5 relative z-10 break-words">
              {info.value}
            </div>
          </div>
        ))}
      </div>

      {/* Colonne Google Maps (2 colonnes) - Intégrée sans marge inutile */}
      <div className="md:col-span-2 order-1 md:order-2 w-full p-0 sm:p-2 flex flex-col">
        <iframe
          title="Google Maps localisation"
          src="https://maps.google.com/maps?q=Av.+Kimwenza+A%2FA25,+Kalamu,+Kinshasa,+RDC&z=15&output=embed"
          width="100%"
          style={{ border: 0 }}
          className="w-full h-[280px] sm:h-[330px] md:h-full md:min-h-[320px] grayscale dark:invert-[90%] dark:hue-rotate-180 dark:brightness-[85%] dark:contrast-[100%] transition-all duration-300 rounded-none"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

    </div>

    {/* Note de disponibilité style bas de terminal (Compacte) */}
    <div className="mt-0 md:mt-6 py-3.5 px-5 border-b border-x-0 md:border border-white/10 bg-white/[0.01] text-center font-mono text-[9px] sm:text-[10px] tracking-widest text-slate-400 uppercase">
      <p>&gt;_ [AVAILABILITY_WINDOW]: Bureau ouvert du Lundi au Samedi • 08h00 - 18h00 [WAT / GMT+1]</p>
    </div>

        </div>
    </section>
  );
};

export default GoogleMapsSection;
