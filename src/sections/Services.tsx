import { motion } from 'framer-motion';
import { Wrench, Zap, Disc, Gauge, Thermometer, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'Mecânica Geral',
    desc: 'Diagnóstico preciso e reparos em motores de todas as marcas.',
    icon: Wrench,
  },
  {
    title: 'Injeção Eletrônica',
    desc: 'Tecnologia de ponta para otimizar o desempenho do seu carro.',
    icon: Zap,
  },
  {
    title: 'Freios e Suspensão',
    desc: 'Segurança em primeiro lugar com componentes de alta qualidade.',
    icon: Disc,
  },
  {
    title: 'Câmbio Automático',
    desc: 'Manutenção preventiva e corretiva especializada.',
    icon: Gauge,
  },
  {
    title: 'Ar Condicionado',
    desc: 'Higienização e recarga de gás para seu conforto total.',
    icon: Thermometer,
  },
  {
    title: 'Revisão Preventiva',
    desc: 'Check-up completo para evitar surpresas no seu caminho.',
    icon: ShieldCheck,
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
          Nossos <span className="text-brand-red">Serviços</span>
        </h2>
        <p className="text-text-muted max-w-xl mx-auto uppercase tracking-widest text-sm font-semibold">
          Soluções completas para manter seu carro sempre novo
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="group glass-red p-8 rounded-[2rem] border-white/5 hover:border-brand-red/20 transition-all cursor-pointer"
          >
            <div className="bg-brand-red/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <item.icon className="w-7 h-7 text-brand-red" />
            </div>
            <h3 className="text-2xl font-bold mb-3 uppercase tracking-tight">{item.title}</h3>
            <p className="text-text-muted leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
