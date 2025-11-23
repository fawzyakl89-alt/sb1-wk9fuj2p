import { LanguageProvider } from './contexts/LanguageContext';
import Hero from './components/Hero';
import BeforeAfter from './components/BeforeAfter';
import Services from './components/Services';
import Materials from './components/Materials';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import WhatsAppButton from './components/WhatsAppButton';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black">
        <Navbar />
        <Hero />
        <BeforeAfter />
        <Services />
        <Materials />
        <WhyChooseUs />
        <Reviews />
        <ContactForm />
        <WhatsAppButton />
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
