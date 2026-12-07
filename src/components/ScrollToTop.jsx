import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Si le lien contient une ancre (ex: /#contact ou /#skills), on défile vers cette section
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    // Sinon, retour instantané et propre tout en haut de la nouvelle page
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant', // Utilisez 'smooth' si vous préférez un glissement animé
    });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
