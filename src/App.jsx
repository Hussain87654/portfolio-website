import './App.css'
import Navbar from './components/Navbar';
import HeroSection from './components/Hero';
import AboutSection from './components/About';
import ServicesSection from './components/Services';
import ProjectsSection from './components/Projects';
import ContactSection from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#0f172a] min-h-screen text-white selection:bg-purple-500/30">
      
      {/* GLOBAL BACKGROUND FIX (Gradienty Style) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-purple-600/20 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 bg-blue-600/20 rounded-full blur-[120px]" />
      </div>

      <Navbar />
      
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;