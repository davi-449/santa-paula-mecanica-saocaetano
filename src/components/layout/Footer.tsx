import { Settings, MapPin, Phone, Camera, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer id="localizacao" className="bg-bg-deep pt-32 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-brand-red p-2 rounded-lg">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl uppercase tracking-tight">
                Santa <span className="text-brand-red">Paula</span>
              </span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              Referência em reparação automotiva com tecnologia de ponta e transparência total com o cliente.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-brand-red/20 hover:border-brand-red/50 transition-all">
                <Camera className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group cursor-pointer">
                <MapPin className="w-5 h-5 text-brand-red shrink-0" />
                <span className="text-text-muted group-hover:text-white transition-colors text-sm">
                  R. Saldanha Marinho, 299<br />
                  S. Caetano do Sul - SP
                </span>
              </li>
              <li className="flex items-center gap-3 group cursor-pointer">
                <Phone className="w-5 h-5 text-brand-red shrink-0" />
                <span className="text-text-muted group-hover:text-white transition-colors text-sm font-semibold">
                  (11) 4224-4530
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Horário</h4>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-brand-red shrink-0" />
              <div className="text-sm text-text-muted space-y-1">
                <p>Segunda — Sexta</p>
                <p className="text-white font-bold">08:00 às 18:00</p>
                <p className="pt-2">Sábado</p>
                <p className="text-white font-bold">Fechado</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Links Rápidos</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#" className="text-text-muted hover:text-brand-red transition-colors uppercase">Início</a></li>
              <li><a href="#servicos" className="text-text-muted hover:text-brand-red transition-colors uppercase">Serviços</a></li>
              <li><a href="#avaliacoes" className="text-text-muted hover:text-brand-red transition-colors uppercase">Avaliações</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-text-muted uppercase tracking-widest">
            © 2026 Oficina Santa Paula. Todos os direitos reservados.
          </p>
          <p className="text-xs text-text-muted uppercase tracking-widest flex items-center gap-2">
            Host em: <span className="text-white font-bold">oficina.davicode.me</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
