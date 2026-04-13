import { Navbar } from './components/layout/Navbar';
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { Reviews } from './sections/Reviews';
import { Map } from './sections/Map';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-bg-deep text-white selection:bg-brand-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Reviews />
        <Map />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
