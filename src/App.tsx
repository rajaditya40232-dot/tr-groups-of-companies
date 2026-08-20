import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EcosystemTicker } from './components/EcosystemTicker';
import { QuickAccessCards } from './components/QuickAccessCards';
import { FounderSection } from './components/FounderSection';
import { VisionMission } from './components/VisionMission';
import { EcosystemDiagram } from './components/EcosystemDiagram';
import { OurCompanies } from './components/OurCompanies';
import { AboutSection } from './components/AboutSection';
import { EatohubShowcase } from './components/EatohubShowcase';
import { EatohubCategories } from './components/EatohubCategories';
import { HowEatohubWorks } from './components/HowEatohubWorks';
import { WarehouseNetwork } from './components/WarehouseNetwork';
import { ShopSection } from './components/ShopSection';
import { ServicesSection } from './components/ServicesSection';
import { PartnerWithUs } from './components/PartnerWithUs';
import { CareersSection } from './components/CareersSection';
import { ContactSection } from './components/ContactSection';
import { OrderTrackingSection } from './components/OrderTrackingSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { ToastNotifications } from './components/ToastNotifications';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const { currentView } = useApp();

  // Scroll to top whenever view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] flex flex-col justify-between selection:bg-[#d4af37] selection:text-[#0a0a0a]">
      {/* Toast Notifications Provider */}
      <ToastNotifications />

      {/* Global Corporate Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <div className="space-y-0">
            <HeroSection />
            <EcosystemTicker />
            <QuickAccessCards />
            <FounderSection />
            <VisionMission />
            <EcosystemDiagram />
            <OurCompanies />
            <EatohubShowcase />
            <EatohubCategories />
            <HowEatohubWorks />
            <WarehouseNetwork />
            <ShopSection />
            <ServicesSection />
            <PartnerWithUs />
            <CareersSection />
            <ContactSection />
          </div>
        )}

        {currentView === 'about' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <AboutSection />
            <FounderSection />
            <VisionMission />
            <OurCompanies />
            <EcosystemDiagram />
            <ContactSection />
          </div>
        )}

        {currentView === 'eatohub' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <EatohubShowcase />
            <EatohubCategories />
            <HowEatohubWorks />
            <ShopSection />
            <PartnerWithUs />
          </div>
        )}

        {currentView === 'shop' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <ShopSection />
            <EatohubCategories />
            <HowEatohubWorks />
          </div>
        )}

        {currentView === 'warehouses' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <WarehouseNetwork />
          </div>
        )}

        {currentView === 'services' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <ServicesSection />
            <EcosystemDiagram />
          </div>
        )}

        {currentView === 'partners' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <PartnerWithUs />
          </div>
        )}

        {currentView === 'careers' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <CareersSection />
          </div>
        )}

        {currentView === 'contact' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <ContactSection />
          </div>
        )}

        {currentView === 'order-tracking' && (
          <div className="pt-8 space-y-0 animate-fadeIn">
            <OrderTrackingSection />
          </div>
        )}
      </main>

      {/* Global Modals & Slide-out Drawers */}
      <CartDrawer />
      <CheckoutModal />
      <OrderConfirmationModal />

      {/* Corporate Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
