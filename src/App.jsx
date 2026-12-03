import { MotionConfig } from 'framer-motion';
import NavbarOni from './components/NavbarOni';
import HeroOni from './components/HeroOni';
import MarqueeOni from './components/MarqueeOni';
import ServiciosOni from './components/ServiciosOni';
import MobileAppsOni from './components/MobileAppsOni';
import PortfolioOni from './components/PortfolioOni';
import SobreMi from './components/SobreMiOni.jsx';
import FooterOni from './components/FooterOni.jsx';
import ChatOni from './components/ChatOni.jsx';
import FxLayer from './components/fx/FxLayer.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#0A0A0E] min-h-screen text-white font-sans selection:bg-purple-600 selection:text-white overflow-x-hidden">
        <FxLayer />
        <NavbarOni />
        <main>
          <HeroOni />
          <MarqueeOni />
          <ServiciosOni />
          <MobileAppsOni />
          <SobreMi />
          <PortfolioOni />
        </main>
        <FooterOni />
        <ChatOni />
      </div>
    </MotionConfig>
  );
}
