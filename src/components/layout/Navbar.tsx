import { motion } from 'framer-motion';
import { Settings, Phone } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-center"
    >
      <div className="w-full max-w-6xl glass rounded-full px-6 py-3 flex items-center justify-between border-white/5 shadow-2xl">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-brand-red p-2 rounded-lg group-hover:rotate-45 transition-transform duration-300">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight uppercase">
            Santa <span className="text-brand-red">Paula</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70 uppercase tracking-widest">
          <a href="#servicos" className="hover:text-brand-red transition-colors">Serviços</a>
          <a href="#avaliacoes" className="hover:text-brand-red transition-colors">Avaliações</a>
          <a href="#localizacao" className="hover:text-brand-red transition-colors">Localização</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="tel:1142244530" className="hidden sm:flex items-center gap-2 text-white/70 hover:text-white transition-colors">
            <Phone className="w-4 h-4 text-brand-red" />
            <span className="font-semibold text-sm">(11) 4224-4530</span>
          </a>
          <Button size="sm">Agendar</Button>
        </div>
      </div>
    </motion.nav>
  );
}
