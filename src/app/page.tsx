import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSearch from '@/components/HeroSearch';
import PropertyCard from '@/components/PropertyCard';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ShieldCheck, MapPin, Award, CheckCircle2, Phone, MessageCircle, Map, Sparkles, Star, Building2, Heart } from 'lucide-react';

export const revalidate = 60;

export default async function HomePage() {
  const properties = await prisma.property.findMany({
    where: { status: 'AVAILABLE' },
    include: {
      realtor: {
        select: {
          id: true,
          name: true,
          email: true,
          creci: true,
          whatsapp: true,
          avatarUrl: true,
          agencyName: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const featuredProperties = properties.filter((p) => p.featured);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-slate-800">
        {/* Background Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80"
            alt="Praia do Bessa João Pessoa"
            className="w-full h-full object-cover filter saturate-110 opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/70 to-slate-950/80"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/80 border border-amber-500/40 text-amber-400 font-bold text-xs shadow-2xl backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-amber-400" /> CRECI 19500 PB • DNA Imóveis Bessa
          </div>

          {/* Headlines */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl font-serif font-extrabold text-white leading-tight tracking-tight">
              Encontre o Seu Imóvel Perfeito no <span className="text-gold-gradient">Bessa e Região</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Ajudo você a comprar, vender e investir com segurança em João Pessoa - PB.
            </p>
          </div>

          {/* Search Box */}
          <div className="pt-4 max-w-5xl mx-auto">
            <HeroSearch />
          </div>

          {/* Quick Stats Badges */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-300 font-medium">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl glass-panel border border-slate-800">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Flats & Pé na Areia</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl glass-panel border border-slate-800">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Bessa & Jardim Oceania</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl glass-panel border border-slate-800">
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Atendimento WhatsApp Direto</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <span className="text-amber-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Oportunidades Selecionadas
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
              Vitrine de Imóveis por <span className="text-gold-gradient">Dany Lima</span>
            </h2>
          </div>
          <Link
            href="/imoveis"
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs border border-slate-800 transition-all flex items-center gap-2"
          >
            Ver Todos os {properties.length} Imóveis →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Interactive Map Callout Banner */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="glass-panel-gold rounded-3xl p-8 sm:p-12 border border-amber-500/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 text-center md:text-left z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/40 uppercase">
              <Map className="w-4 h-4" /> Busca Interativa
            </span>
            <h3 className="text-2xl sm:text-4xl font-serif font-extrabold text-white">
              Explore os Imóveis Diretamente no <span className="text-gold-gradient">Mapa de João Pessoa</span>
            </h3>
            <p className="text-slate-300 text-sm max-w-xl">
              Veja a localização exata de cada flat, cobertura e apartamento pé na areia com as etiquetas de preço no mapa.
            </p>
          </div>

          <Link
            href="/mapa"
            className="px-8 py-4 rounded-2xl bg-gold-gradient text-slate-950 font-extrabold text-sm hover:opacity-95 transition-all shadow-xl shadow-amber-500/20 shrink-0 z-10 flex items-center gap-2"
          >
            <Map className="w-5 h-5" /> Abrir Mapa em Tela Cheia
          </Link>
        </div>
      </section>

      {/* "Quem Sou Eu?" Section */}
      <section className="py-20 bg-slate-950/60 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/60 aspect-[4/5] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Dany Lima Corretora de Imóveis"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-amber-500/40">
                <p className="text-white font-serif font-bold text-lg">Dany Lima</p>
                <p className="text-amber-400 text-xs font-mono">CRECI 19500 PB • @danyimoveisjp</p>
              </div>
            </div>
          </div>

          {/* Info & Pillars */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">Compromisso e Excelência</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
                Quem sou eu?
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Sou corretora de imóveis e ajudo pessoas a realizarem o sonho de um novo lar em João Pessoa. Meu compromisso é garantir segurança, transparência e as melhores oportunidades em cada etapa.
              </p>
            </div>

            {/* 6 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl glass-panel border border-slate-800 space-y-1">
                <p className="text-amber-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Responsável
                </p>
                <p className="text-slate-400">Compromisso com cada detalhe do seu processo imobiliário.</p>
              </div>

              <div className="p-4 rounded-2xl glass-panel border border-slate-800 space-y-1">
                <p className="text-amber-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Confiança
                </p>
                <p className="text-slate-400">Transparência que gera segurança em cada decisão.</p>
              </div>

              <div className="p-4 rounded-2xl glass-panel border border-slate-800 space-y-1">
                <p className="text-amber-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Dedicada
                </p>
                <p className="text-slate-400">Dedicação total para encontrar o imóvel ideal para você.</p>
              </div>

              <div className="p-4 rounded-2xl glass-panel border border-slate-800 space-y-1">
                <p className="text-amber-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Atenciosa
                </p>
                <p className="text-slate-400">Escuto, entendo e apresento soluções sob medida.</p>
              </div>

              <div className="p-4 rounded-2xl glass-panel border border-slate-800 space-y-1">
                <p className="text-amber-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Conhecimento
                </p>
                <p className="text-slate-400">Informações precisas do mercado de João Pessoa.</p>
              </div>

              <div className="p-4 rounded-2xl glass-panel border border-slate-800 space-y-1">
                <p className="text-amber-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Empática
                </p>
                <p className="text-slate-400">Cada história de cliente merece ser respeitada e celebrada.</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/5583998624667?text=Olá%20Dany!%20Gostaria%20de%20conversar%20sobre%20imóveis."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all"
              >
                <MessageCircle className="w-4 h-4" /> Falar com Dany no WhatsApp: (83) 99862-4667
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
