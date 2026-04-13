import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Carlos Eduardo',
    text: 'Excelente atendimento! Profissionais extremamente competentes e transparentes. Levo meu carro lá há anos e nunca tive problemas. Recomendo fortemente!',
    source: 'Google Review',
    rating: 5
  },
  {
    name: 'Mariana Silva',
    text: 'Sempre sou muito bem atendida. O orçamento é justo e explicam tudo o que precisa ser feito com detalhes. Melhor oficina de S. Caetano.',
    source: 'Google Review',
    rating: 5
  },
  {
    name: 'Ricardo Souza',
    text: 'Equipe técnica de primeira. Resolveram um problema eletrônico no meu carro que nenhuma outra oficina conseguiu. Nota 10!',
    source: 'Google Review',
    rating: 5
  }
];

export function Reviews() {
  return (
    <section id="avaliacoes" className="py-32 bg-brand-red/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
            O que dizem nossos <span className="text-brand-red">Clientes</span>
          </h2>
          <div className="flex justify-center items-center gap-2 text-brand-yellow">
            <span className="text-2xl font-bold text-white mr-2">4.9/5</span>
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[2rem] border-white/5 flex flex-col justify-between"
            >
              <p className="text-lg italic text-text-muted mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div>
                <div className="font-bold uppercase tracking-widest text-brand-red text-sm mb-1">{review.name}</div>
                <div className="text-xs text-text-muted uppercase tracking-tighter">{review.source}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
