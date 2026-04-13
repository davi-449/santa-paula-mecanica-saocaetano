import { MapPin, Navigation } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Map() {
  return (
    <section id="localizacao" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="glass-red rounded-[3rem] overflow-hidden border-white/5 grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 md:p-20 space-y-8">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
              Nossa <span className="text-brand-red">Localização</span>
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-brand-red shrink-0" />
                <div>
                  <h4 className="text-xl font-bold uppercase tracking-tight text-white">Endereço</h4>
                  <p className="text-text-muted text-lg">
                    Rua Saldanha Marinho, 299<br />
                    Bairro Santa Paula, São Caetano do Sul - SP<br />
                    CEP: 09541-000
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Navigation className="w-8 h-8 text-brand-red shrink-0" />
                <div>
                  <h4 className="text-xl font-bold uppercase tracking-tight text-white">Como chegar</h4>
                  <p className="text-text-muted text-lg">
                    Estamos localizados em uma das principais vias do bairro Santa Paula, com fácil acesso por SCS e Santo André.
                  </p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto"
                onClick={() => window.open('https://maps.app.goo.gl/K8m7T7pXp4n8S8X8A', '_blank')}
              >
                Abrir no Google Maps
              </Button>
            </div>
          </div>
          <div className="h-[400px] lg:h-auto bg-neutral-900 relative grayscale hover:grayscale-0 transition-all duration-500">
            {/* Mocking a map image since I can't embed a real interactive map easily without an API key */}
            <div className="absolute inset-0 flex items-center justify-center bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=-23.618,-46.558&zoom=15&size=800x800&scale=2&maptype=roadmap&markers=color:red%7C-23.618,-46.558')] bg-cover bg-center">
               <div className="bg-brand-red w-6 h-6 rounded-full animate-ping" />
               <div className="bg-brand-red w-4 h-4 rounded-full absolute" />
            </div>
            <div className="absolute inset-0 bg-brand-red/10 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
