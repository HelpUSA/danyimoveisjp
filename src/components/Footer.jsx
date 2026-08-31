import React from "react";
import { FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

const Footer = ({ t }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-10 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Coluna 1: Marca & Perfil */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-serif font-extrabold flex items-center justify-center text-xs">
                DL
              </div>
              <span className="font-serif font-extrabold text-white text-lg">Dany Lima</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.footer.creci}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Especialista em compra, venda e investimento em flats e apartamentos à beira-mar em João Pessoa.
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Navegação</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-amber-400 transition">{t.nav.inicio}</a></li>
              <li><a href="#sobre" className="hover:text-amber-400 transition">{t.nav.sobre}</a></li>
              <li><a href="#servicos" className="hover:text-amber-400 transition">{t.nav.servicos}</a></li>
              <li><a href="#imoveis" className="hover:text-amber-400 transition">{t.nav.imoveis}</a></li>
              <li><a href="#contato" className="hover:text-amber-400 transition">{t.nav.contato}</a></li>
            </ul>
          </div>

          {/* Coluna 3: Instagram */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Rede Social</h4>
            <a
              href="https://www.instagram.com/danyimoveisjp/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 font-bold text-xs"
            >
              <FaInstagram className="text-base" /> @danyimoveisjp
            </a>
            <p className="text-xs text-slate-400">
              Vídeos diários das melhores oportunidades no Bessa e Jardim Oceania.
            </p>
          </div>

          {/* Coluna 4: Contato */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Atendimento</h4>
            <div className="space-y-2">
              <p className="flex items-center gap-2 text-slate-300">
                <FaMapMarkerAlt className="text-amber-400" /> Bessa / Jardim Oceania - JP
              </p>
              <p className="flex items-center gap-2 text-emerald-400 font-bold">
                <FaWhatsapp /> (83) 99862-4667
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <FaEnvelope className="text-amber-400" /> dany@imoveis.com
              </p>
            </div>
          </div>
        </div>

        {/* Rodapé Bottom */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {t.footer.direitos}</p>
          <p className="flex items-center gap-1">
            Desenvolvido com excelência por <strong className="text-amber-400">HelpUS</strong>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
