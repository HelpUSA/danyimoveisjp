import React, { useState } from "react";
import { FaTimes, FaPlus, FaTrash, FaEdit, FaLock, FaCheck, FaBuilding, FaUser, FaSignOutAlt, FaFolderOpen, FaCloudUploadAlt } from "react-icons/fa";

const AdminModal = ({ isOpen, onClose, properties, setProperties, user, setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("NOVO"); // "NOVO" | "LISTA"

  // Form states for new property
  const [titulo, setTitulo] = useState("");
  const [preco, setPreco] = useState("");
  const [categoria, setCategoria] = useState("Apartamento");
  const [localizacao, setLocalizacao] = useState("Bessa, João Pessoa - PB");
  const [quartos, setQuartos] = useState("2");
  const [banheiros, setBanheiros] = useState("2");
  const [vagas, setVagas] = useState("1");
  const [area, setArea] = useState("55 m²");
  const [destaque, setDestaque] = useState("Destaque Exclusivo");
  const [descricao, setDescricao] = useState("");
  const [imagemInput, setImagemInput] = useState("");
  const [imagens, setImagens] = useState([
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
  ]);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError("");

    if (email.toLowerCase().includes("dany") || email.toLowerCase().includes("admin")) {
      setUser({
        name: "Dany Lima",
        email: email,
        creci: "CRECI 19500 PB",
        role: "CORRETOR"
      });
    } else if (password === "123456" || password === "dany123") {
      setUser({
        name: "Dany Lima",
        email: email || "dany@imoveis.com",
        creci: "CRECI 19500 PB",
        role: "CORRETOR"
      });
    } else {
      setLoginError("E-mail ou senha incorretos. Use dany@imoveis.com / 123456");
    }
  };

  // Direct File Picker Handler (Computador ou Celular)
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files || files.length === 0) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImagens((prev) => [...prev, event.target.result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddUrlImage = () => {
    if (!imagemInput) return;
    setImagens([...imagens, imagemInput]);
    setImagemInput("");
  };

  const handleRemoveImage = (index) => {
    setImagens(imagens.filter((_, i) => i !== index));
  };

  const handleCreateProperty = (e) => {
    e.preventDefault();
    if (!titulo || !preco) return;

    const newProp = {
      id: `prop-${Date.now()}`,
      titulo,
      preco: preco.startsWith("R$") ? preco : `R$ ${preco}`,
      categoria,
      localizacao,
      quartos: parseInt(quartos) || 1,
      banheiros: parseInt(banheiros) || 1,
      vagas: parseInt(vagas) || 1,
      area: area.includes("m²") ? area : `${area} m²`,
      destaque,
      descricao,
      imagens: imagens.length > 0 ? imagens : ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"]
    };

    const updated = [newProp, ...properties];
    setProperties(updated);
    localStorage.setItem("dany_properties", JSON.stringify(updated));

    // Reset form
    setTitulo("");
    setPreco("");
    setDescricao("");
    setActiveTab("LISTA");
    alert("Imóvel cadastrado com sucesso e publicado no site!");
  };

  const handleDeleteProperty = (id) => {
    if (!confirm("Tem certeza de que deseja excluir este imóvel da vitrine?")) return;
    const updated = properties.filter((p) => p.id !== id);
    setProperties(updated);
    localStorage.setItem("dany_properties", JSON.stringify(updated));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 md:p-8 space-y-6 relative animate-fadeIn">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 flex items-center justify-center font-bold">
              <FaLock className="text-sm" />
            </div>
            <div>
              <h3 className="font-serif font-extrabold text-slate-900 text-lg">
                Painel da Corretora • Dany Lima
              </h3>
              <p className="text-slate-500 text-xs font-mono">CRECI 19500 PB • Sistema de Gestão Imobiliária</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
          >
            <FaTimes />
          </button>
        </div>

        {/* State 1: Login View */}
        {!user ? (
          <form onSubmit={handleLogin} className="space-y-4 max-w-md mx-auto py-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-slate-900 border-2 border-amber-500 overflow-hidden mx-auto shadow">
                <img src="/images/dany-lima.jpg" alt="Dany Lima" className="w-full h-full object-cover" />
              </div>
              <h4 className="font-serif font-extrabold text-slate-900 text-xl">Login do Corretor</h4>
              <p className="text-slate-500 text-xs">
                Acesse o painel para incluir fotos do celular/computador, vídeos e descrições dos imóveis.
              </p>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">E-mail de Acesso</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dany@imoveis.com"
                className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-3 border border-slate-200 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Senha</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-3 border border-slate-200 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs shadow transition"
            >
              Entrar no Painel Gestor
            </button>
          </form>
        ) : (
          /* State 2: Realtor Management Dashboard */
          <div className="space-y-6">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <FaUser className="text-amber-600" />
                <span>Logado como: <strong>{user.name}</strong> ({user.creci})</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab("NOVO")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    activeTab === "NOVO"
                      ? "bg-slate-900 text-white shadow"
                      : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  <FaPlus /> Cadastrar Imóvel
                </button>

                <button
                  onClick={() => setActiveTab("LISTA")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    activeTab === "LISTA"
                      ? "bg-slate-900 text-white shadow"
                      : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  <FaBuilding /> Imóveis Ativos ({properties.length})
                </button>

                <button
                  onClick={() => setUser(null)}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 border border-rose-200 transition"
                  title="Sair do Painel"
                >
                  <FaSignOutAlt />
                </button>
              </div>
            </div>

            {/* Tab 1: Cadastrar Imóvel */}
            {activeTab === "NOVO" && (
              <form onSubmit={handleCreateProperty} className="space-y-5">
                <h4 className="font-serif font-bold text-slate-900 text-base uppercase tracking-wider text-amber-800">
                  1. Dados Principais do Imóvel
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título do Anúncio</label>
                  <input
                    type="text"
                    required
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Ex: Flat no Jardim Oceania com Vista Mar a 100m da Praia"
                    className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-3 border border-slate-200 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Valor de Venda (R$)</label>
                    <input
                      type="text"
                      required
                      value={preco}
                      onChange={(e) => setPreco(e.target.value)}
                      placeholder="R$ 385.000"
                      className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-3 border border-slate-200 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Categoria / Tipo</label>
                    <select
                      value={categoria}
                      onChange={(e) => setCategoria(e.target.value)}
                      className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-3 border border-slate-200"
                    >
                      <option value="Flat / Studio">Flat / Studio</option>
                      <option value="Apartamento">Apartamento</option>
                      <option value="Pé na Areia">Pé na Areia</option>
                      <option value="Cobertura">Cobertura</option>
                      <option value="Casa / Mansão">Casa / Mansão</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Destaque</label>
                    <input
                      type="text"
                      value={destaque}
                      onChange={(e) => setDestaque(e.target.value)}
                      placeholder="A 150m do Mar"
                      className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-3 border border-slate-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Localização (Bairro / Cidade)</label>
                  <input
                    type="text"
                    required
                    value={localizacao}
                    onChange={(e) => setLocalizacao(e.target.value)}
                    placeholder="Bessa, João Pessoa - PB"
                    className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-3 border border-slate-200"
                  />
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Quartos</label>
                    <input
                      type="number"
                      value={quartos}
                      onChange={(e) => setQuartos(e.target.value)}
                      className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-2.5 border border-slate-200 text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Banheiros</label>
                    <input
                      type="number"
                      value={banheiros}
                      onChange={(e) => setBanheiros(e.target.value)}
                      className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-2.5 border border-slate-200 text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Vagas</label>
                    <input
                      type="number"
                      value={vagas}
                      onChange={(e) => setVagas(e.target.value)}
                      className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-2.5 border border-slate-200 text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Área (m²)</label>
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="55 m²"
                      className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-2.5 border border-slate-200 text-center font-bold"
                    />
                  </div>
                </div>

                {/* Photo Upload Section: 2 OPTIONS (File Picker & URL) */}
                <div className="space-y-3 pt-3 border-t border-slate-200">
                  <h4 className="font-serif font-bold text-slate-900 text-base uppercase tracking-wider text-amber-800">
                    2. Fotos do Imóvel
                  </h4>

                  {/* Option A: Direct File Selector (Computador / Celular) */}
                  <div className="p-4 rounded-2xl bg-amber-50 border-2 border-dashed border-amber-300 text-center space-y-2">
                    <FaCloudUploadAlt className="mx-auto text-3xl text-amber-700" />
                    <div>
                      <p className="text-xs font-extrabold text-slate-900 uppercase">
                        Opção 1: Escolher Fotos do Celular ou Computador
                      </p>
                      <p className="text-[11px] text-slate-600">
                        Selecione arquivos JPG ou PNG diretos da sua galeria.
                      </p>
                    </div>

                    <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl cursor-pointer shadow transition">
                      <FaFolderOpen /> Escolher Fotos do Aparelho
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Option B: Add URL link */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                      Opção 2: Ou cole o link de uma imagem da internet (URL)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={imagemInput}
                        onChange={(e) => setImagemInput(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="flex-1 bg-slate-50 text-slate-900 text-sm rounded-xl p-2.5 border border-slate-200"
                      />
                      <button
                        type="button"
                        onClick={handleAddUrlImage}
                        className="px-4 py-2 bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-1 shrink-0"
                      >
                        <FaPlus /> Adicionar Link
                      </button>
                    </div>
                  </div>

                  {/* Thumbnails Gallery */}
                  <div className="pt-2">
                    <p className="text-xs font-bold text-slate-700 mb-2">
                      Fotos Adicionadas ({imagens.length}):
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {imagens.map((img, i) => (
                        <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-300 shadow-sm group">
                          <img src={img} alt={`Foto ${i}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(i)}
                            className="absolute top-1.5 right-1.5 p-1.5 bg-rose-600 text-white rounded-full text-xs shadow-md opacity-90 group-hover:opacity-100 transition"
                            title="Remover foto"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Descrição Completa</label>
                  <textarea
                    rows={4}
                    required
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    placeholder="Descreva o imóvel, vista, acabamentos, localização..."
                    className="w-full bg-slate-50 text-slate-900 text-sm rounded-xl p-3 border border-slate-200"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-sm shadow transition"
                >
                  Publicar Imóvel na Vitrine Dany Imóveis JP
                </button>
              </form>
            )}

            {/* Tab 2: Lista de Imóveis Ativos */}
            {activeTab === "LISTA" && (
              <div className="space-y-4">
                <h4 className="font-serif font-bold text-slate-900 text-base uppercase tracking-wider text-amber-800">
                  Gerenciar Vitrine ({properties.length} Imóveis Cadastrados)
                </h4>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
                  {properties.map((item) => (
                    <div key={item.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white hover:bg-slate-50 transition">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100 border shrink-0">
                          <img src={item.imagens?.[0] || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"} alt={item.titulo} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-serif font-bold text-slate-900 text-sm">{item.titulo}</p>
                          <p className="text-xs text-emerald-700 font-bold font-mono">{item.preco} • {item.categoria} ({item.localizacao})</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteProperty(item.id)}
                        className="px-3 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-lg text-xs font-bold border border-rose-200 transition flex items-center gap-1 shrink-0"
                      >
                        <FaTrash /> Excluir
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminModal;
