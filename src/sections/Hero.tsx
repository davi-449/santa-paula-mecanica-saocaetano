import { motion } from 'framer-motion';
import { Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-32 pb-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-red/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-brand-yellow/10 blur-[80px] rounded-full -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl text-center space-y-8"
      >
        <div className="flex justify-center gap-3">
          <Badge variant="glass" className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />
            Especialistas em Mecânica
          </Badge>
          <Badge variant="yellow" className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-current" />
            Nota 4.9 no Google
          </Badge>
        </div>

        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-tight text-balance">
          Sua <span className="text-brand-red">Oficina</span> de Confiança em <span className="text-white/40">São Caetano</span>
        </h1>

        <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto text-balance">
          Há mais de 20 anos cuidando do seu veículo com a precisão e a tecnologia que ele merece. Transparência total e excelência técnica.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button size="xl" className="group">
            Agendar Agora
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" size="xl">
            Ver Serviços
          </Button>
        </div>
      </motion.div>

      {/* Stats mockup */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 glass px-12 py-8 rounded-3xl"
      >
        <div className="text-center">
          <div className="text-3xl font-black text-white">4.9/5</div>
          <div className="text-xs text-text-muted uppercase tracking-widest mt-1">Avaliação</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-black text-white">+10k</div>
          <div className="text-xs text-text-muted uppercase tracking-widest mt-1">Clientes</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-black text-white">25+</div>
          <div className="text-xs text-text-muted uppercase tracking-widest mt-1">Anos Exp.</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-black text-white">100%</div>
          <div className="text-xs text-text-muted uppercase tracking-widest mt-1">Garantia</div>
        </div>
      </motion.div>
    </section>
  );
}
