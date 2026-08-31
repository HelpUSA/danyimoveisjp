'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Building2, Search, Heart, User, LogOut, LayoutDashboard, PlusCircle, ShieldCheck, Menu, X, Map, MessageCircle, Sparkles } from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    fetchUserAndFavorites();
  }, [pathname]);

  const fetchUserAndFavorites = async () => {
    try {
      const resUser = await fetch('/api/auth/me');
      const dataUser = await resUser.json();
      setUser(dataUser.user);

      if (dataUser.user) {
        const resFav = await fetch('/api/portal/favorites');
        const dataFav = await resFav.json();
        setFavoritesCount(dataFav.favorites?.length || 0);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setUserDropdownOpen(false);
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo: Dany Lima Imóveis JP */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-gold-gradient flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
              alt="Dany Lima"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-white font-serif">Dany Lima</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono">
                CRECI 19500
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">
              Imóveis JP • Bessa e Região
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link
            href="/"
            className={`hover:text-amber-400 transition-colors ${pathname === '/' ? 'text-amber-400 font-semibold' : ''}`}
          >
            Início
          </Link>
          <Link
            href="/imoveis"
            className={`hover:text-amber-400 transition-colors ${pathname.startsWith('/imoveis') ? 'text-amber-400 font-semibold' : ''}`}
          >
            Imóveis à Venda
          </Link>

          {/* Direct Map Link */}
          <Link
            href="/mapa"
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
              pathname === '/mapa'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20'
            }`}
          >
            <Map className="w-3.5 h-3.5" /> Mapa de Imóveis
          </Link>

          <a
            href="https://www.instagram.com/danyimoveisjp/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition-colors flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" /> @danyimoveisjp
          </a>
        </nav>

        {/* Desktop Action & Auth Menu */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://wa.me/5583998624667?text=Olá%20Dany!%20Acessei%20seu%20site%20danyimoveisjp.helpusbr.com."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4" /> (83) 99862-4667
          </a>

          {/* Favorites counter */}
          <Link
            href="/dashboard"
            className="relative p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-all"
            title="Seus Favoritos"
          >
            <Heart className="w-5 h-5" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-500 text-slate-950 font-bold text-xs rounded-full flex items-center justify-center shadow">
                {favoritesCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-3 p-1.5 pr-4 rounded-full bg-slate-900 border border-amber-500/30 hover:border-amber-500/60 transition-all text-left"
              >
                <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300 font-bold overflow-hidden">
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    user.name.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-white truncate max-w-[120px]">{user.name}</p>
                  <p className="text-[10px] text-amber-400 font-mono">
                    {user.role === 'ADMIN' ? 'ADMIN' : user.role === 'CORRETOR' ? (user.creci || 'CORRETOR') : 'COMPRADOR'}
                  </p>
                </div>
              </button>

              {/* Dropdown Menu */}
              {userDropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 glass-panel-gold rounded-2xl p-2 shadow-2xl z-50 text-sm">
                  <div className="px-3 py-2 border-b border-slate-800 mb-1">
                    <p className="text-xs text-slate-400">Conectado como</p>
                    <p className="text-xs font-bold text-white truncate">{user.email}</p>
                  </div>

                  <Link
                    href="/dashboard"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-200 hover:bg-amber-500/10 hover:text-amber-300 transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-amber-400" />
                    Painel do Usuário
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-colors mt-1 border-t border-slate-800/60"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair da Conta
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition-all border border-slate-800"
              >
                Entrar
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-amber-400"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel-gold border-t border-slate-800 px-4 py-6 space-y-4">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-200 font-medium hover:text-amber-400"
          >
            Início
          </Link>
          <Link
            href="/imoveis"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-200 font-medium hover:text-amber-400"
          >
            Imóveis à Venda
          </Link>
          <Link
            href="/mapa"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-amber-300 font-bold hover:text-amber-400"
          >
            🗺️ Ver Imóveis no Mapa
          </Link>

          <a
            href="https://wa.me/5583998624667?text=Olá%20Dany!%20Acessei%20seu%20site%20danyimoveisjp.helpusbr.com."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs text-center flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp: (83) 99862-4667
          </a>
        </div>
      )}
    </header>
  );
}
