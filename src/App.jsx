import { MotionConfig } from 'framer-motion';
import NavbarOni from './components/NavbarOni';
import HeroOni from './components/HeroOni';
import MarqueeOni from './components/MarqueeOni';
import ServiciosOni from './components/ServiciosOni';
import MobileAppsOni from './components/MobileAppsOni';
import PortfolioOni from './components/PortfolioOni';
import ResenasOni from './components/ResenasOni';
import PreciosOni from './components/PreciosOni';
import ProcesoOni from './components/ProcesoOni';
import SobreMi from './components/SobreMiOni.jsx';
import FaqOni from './components/FaqOni';
import CtaFinalOni from './components/CtaFinalOni';
import FooterOni from './components/FooterOni.jsx';
import ChatOni from './components/ChatOni.jsx';
import FxLayer from './components/fx/FxLayer.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#0A0A0E] min-h-screen text-white font-sans selection:bg-purple-600 selection:text-white overflow-x-clip">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-purple-600 focus:text-white focus:text-sm"
        >
          Saltar al contenido
        </a>
        <FxLayer />
        <NavbarOni />
        <main id="contenido">
          <HeroOni />
          <MarqueeOni />
          <ServiciosOni />
          <MobileAppsOni />
          <PortfolioOni />
          <ResenasOni />
          <PreciosOni />
          <ProcesoOni />
          <SobreMi />
          <FaqOni />
          <CtaFinalOni />
        </main>
        <FooterOni />
        <ChatOni />
      </div>
    </MotionConfig>
  );
}
