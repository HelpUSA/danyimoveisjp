import Link from 'next/link';
import { Building2, Phone, Mail, MapPin, ShieldCheck, Heart, MessageCircle, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
          {/* Brand & About */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/20 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                  alt="Dany Lima"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-extrabold text-lg tracking-tight text-white font-serif">Dany Lima</span>
                <p className="text-[10px] text-amber-400 font-mono">CRECI 19500 PB</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Corretora de imóveis credenciada em João Pessoa - PB. Especialista em compras, vendas e investimentos de alta rentabilidade no Bessa, Jardim Oceania e região.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>DNA Imóveis Bessa • Atendimento de Excelência</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/imoveis" className="hover:text-amber-400 transition-colors">
                  Imóveis em Destaque
                </Link>
              </li>
              <li>
                <Link href="/mapa" className="text-amber-300 hover:text-amber-400 transition-colors font-bold">
                  🗺️ Mapa de Localizações
                </Link>
              </li>
            </ul>
          </div>

          {/* Instagram & Social */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Redes Sociais</h4>
            <div className="space-y-2 text-sm">
              <a
                href="https://www.instagram.com/danyimoveisjp/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors font-semibold"
              >
                <Sparkles className="w-4 h-4" /> @danyimoveisjp
              </a>
              <p className="text-xs text-slate-400">
                Siga no Instagram para receber em primeira mão novos flats, lançamentos e oportunidades pé na areia no Bessa.
              </p>
            </div>
          </div>

          {/* Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Contato Direto</h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>João Pessoa - PB (Bessa e Jardim Oceania)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/5583998624667?text=Olá%20Dany!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  WhatsApp: (83) 99862-4667
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>dany@imoveis.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <p>© {new Date().getFullYear()} Dany Lima | Imóveis JP (danyimoveisjp.helpusbr.com). Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Desenvolvido por <strong className="text-amber-400">HelpUS</strong>.
          </p>
        </div>
      </div>
    </footer>
  );
}
