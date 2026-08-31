import React from "react";
import { FaHome, FaHandshake, FaChartLine } from "react-icons/fa";

const serviceIcons = [FaHome, FaHandshake, FaChartLine];

const ServicosGrid = ({ t }) => {
  return (
    <section id="servicos" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-amber-800 font-bold text-xs uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            Soluções Imobiliárias
          </span>
          <h2 className="text-3xl font-serif font-extrabold text-slate-900">
            {t.servicos.titulo}
          </h2>
          <p className="text-slate-600 text-sm">
            {t.servicos.subtitulo}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.servicos.itens.map((servico, index) => {
            const IconComponent = serviceIcons[index % serviceIcons.length];
            return (
              <div
                key={servico.id}
                className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all space-y-4 text-center group"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center mx-auto text-2xl group-hover:scale-110 transition-transform">
                  <IconComponent />
                </div>
                <h3 className="font-serif font-bold text-slate-900 text-lg">
                  {servico.titulo}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {servico.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicosGrid;
