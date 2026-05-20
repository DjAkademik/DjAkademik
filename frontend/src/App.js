import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServiceCategories from "@/components/ServiceCategories";
import AboutSection from "@/components/AboutSection";
import ContactsSection from "@/components/ContactsSection";
import PaymentSection from "@/components/PaymentSection";
import ConsultationSection from "@/components/ConsultationSection";
import CooperationSection from "@/components/CooperationSection";
import Footer from "@/components/Footer";
import "@/App.css";

function HomePage() {
  return (
    <div data-testid="home-page" className="min-h-screen bg-white">
      <TopBar />
      <Header />
      <main>
        <HeroSection />
        <ServiceCategories />
        <AboutSection />
        <ConsultationSection />
        <PaymentSection />
        <ContactsSection />
        <CooperationSection />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
