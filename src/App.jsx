import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'
import { NavLink } from 'react-router-dom'

function Sidebar({ session }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const user = session?.user ?? null
  const userEmail = user?.email ?? 'Usuário'
  const userAvatar = user?.user_metadata?.avatar_url ?? user?.user_metadata?.picture ?? user?.user_metadata?.photo_url ?? ''
  const initials = (userEmail?.trim()?.charAt(0) ?? 'U').toUpperCase()

  async function handleLogout() {
    await supabase.auth.signOut()
    setMenuOpen(false)
  }

  return (
    <aside className="h-full w-64 fixed left-0 top-0 bg-[#1F1B18] flex flex-col py-8 pr-4 z-40">
      <div className="px-8 mb-10">
        <h1 className="text-xl font-serif text-[#F2CA50]">VIRAR</h1>
      </div>
      <nav className="flex-1 space-y-1">
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 py-3 px-8 bg-[#2E2926] text-[#F2CA50] rounded-r-full border-l-4 border-[#D4AF37] transition-transform translate-x-1'
              : 'flex items-center gap-4 py-3 px-8 text-[#EAE1DB] opacity-60 hover:bg-[#2E2926] hover:opacity-100 transition-colors duration-200 ease-in-out'
          }
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-body font-medium text-sm">Dashboard</span>
        </NavLink>
        <NavLink
          to="/funerarias"
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 py-3 px-8 bg-[#2E2926] text-[#F2CA50] rounded-r-full border-l-4 border-[#D4AF37] transition-transform translate-x-1'
              : 'flex items-center gap-4 py-3 px-8 text-[#EAE1DB] opacity-60 hover:bg-[#2E2926] hover:opacity-100 transition-colors duration-200 ease-in-out'
          }
        >
          <span className="material-symbols-outlined">account_balance</span>
          <span className="font-body font-medium text-sm">Funerárias</span>
        </NavLink>
        <NavLink
          to="/servicos"
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 py-3 px-8 bg-[#2E2926] text-[#F2CA50] rounded-r-full border-l-4 border-[#D4AF37] transition-transform translate-x-1'
              : 'flex items-center gap-4 py-3 px-8 text-[#EAE1DB] opacity-60 hover:bg-[#2E2926] hover:opacity-100 transition-colors duration-200 ease-in-out'
          }
        >
          <span className="material-symbols-outlined">settings_heart</span>
          <span className="font-body font-medium text-sm">Serviços</span>
        </NavLink>
        <NavLink
          to="/categorias"
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 py-3 px-8 bg-[#2E2926] text-[#F2CA50] rounded-r-full border-l-4 border-[#D4AF37] transition-transform translate-x-1'
              : 'flex items-center gap-4 py-3 px-8 text-[#EAE1DB] opacity-60 hover:bg-[#2E2926] hover:opacity-100 transition-colors duration-200 ease-in-out'
          }
        >
          <span className="material-symbols-outlined">category</span>
          <span className="font-body font-medium text-sm">Categorias</span>
        </NavLink>
        <NavLink
          to="/regioes"
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 py-3 px-8 bg-[#2E2926] text-[#F2CA50] rounded-r-full border-l-4 border-[#D4AF37] transition-transform translate-x-1'
              : 'flex items-center gap-4 py-3 px-8 text-[#EAE1DB] opacity-60 hover:bg-[#2E2926] hover:opacity-100 transition-colors duration-200 ease-in-out'
          }
        >
          <span className="material-symbols-outlined">map</span>
          <span className="font-body font-medium text-sm">Regiões</span>
        </NavLink>
        <NavLink
          to="/planos"
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 py-3 px-8 bg-[#2E2926] text-[#F2CA50] rounded-r-full border-l-4 border-[#D4AF37] transition-transform translate-x-1'
              : 'flex items-center gap-4 py-3 px-8 text-[#EAE1DB] opacity-60 hover:bg-[#2E2926] hover:opacity-100 transition-colors duration-200 ease-in-out'
          }
        >
          <span className="material-symbols-outlined">payments</span>
          <span className="font-body font-medium text-sm">Planos</span>
        </NavLink>
        <NavLink
          to="/parcerias"
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 py-3 px-8 bg-[#2E2926] text-[#F2CA50] rounded-r-full border-l-4 border-[#D4AF37] transition-transform translate-x-1'
              : 'flex items-center gap-4 py-3 px-8 text-[#EAE1DB] opacity-60 hover:bg-[#2E2926] hover:opacity-100 transition-colors duration-200 ease-in-out'
          }
        >
          <span className="material-symbols-outlined">handshake</span>
          <span className="font-body font-medium text-sm">Parcerias</span>
        </NavLink>
        <NavLink
          to="/usuarios"
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-4 py-3 px-8 bg-[#2E2926] text-[#F2CA50] rounded-r-full border-l-4 border-[#D4AF37] transition-transform translate-x-1'
              : 'flex items-center gap-4 py-3 px-8 text-[#EAE1DB] opacity-60 hover:bg-[#2E2926] hover:opacity-100 transition-colors duration-200 ease-in-out'
          }
        >
          <span className="material-symbols-outlined">group</span>
          <span className="font-body font-medium text-sm">Usuários</span>
        </NavLink>
      </nav>
      <div className="px-8 mt-auto pt-8 border-t border-[#2E2926] relative">
        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          className="w-full flex items-center gap-3 text-left rounded-xl p-2 -m-2 hover:bg-[#2E2926] transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-[#393430] flex items-center justify-center border border-[#4d4635] overflow-hidden text-[#f2ca50] font-semibold">
            {userAvatar ? (
              <img alt={userEmail} className="w-full h-full object-cover" src={userAvatar} />
            ) : (
              <span>{initials}</span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#eae1db] truncate">{userEmail}</p>
            <p className="text-[10px] text-[#d0c5af] uppercase tracking-tighter">Status: {session ? 'Online' : 'Offline'}</p>
          </div>
          <span className="material-symbols-outlined text-[#d0c5af]">expand_more</span>
        </button>
        {menuOpen ? (
          <div className="absolute bottom-full left-8 right-4 mb-3 bg-[#231f1c] border border-[#4d4635] rounded-xl shadow-2xl overflow-hidden">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#eae1db] hover:bg-[#2E2926] transition-colors"
            >
              <span className="material-symbols-outlined text-[#f2ca50]">logout</span>
              <span>Sair</span>
            </button>
          </div>
        ) : null}
      </div>
    </aside>
  )
}

function PanelFooter() {
  return (
    <footer className="mt-20 py-12 px-8 border-t border-[#EAE1DB]/5 bg-[#161310] flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto">
      <div className="text-2xl font-serif italic text-[#D4AF37]">VIRAR</div>
      <div className="font-body text-xs tracking-widest text-[#EAE1DB] opacity-50">© 2024 VIRAR. Todos os direitos reservados.</div>
      <div className="flex gap-6">
        <a className="font-body text-xs tracking-widest text-[#EAE1DB] opacity-50 hover:text-[#F2CA50] transition-colors" href="#">Políticas de Privacidade</a>
        <a className="font-body text-xs tracking-widest text-[#EAE1DB] opacity-50 hover:text-[#F2CA50] transition-colors" href="#">Termos de Uso</a>
        <a className="font-body text-xs tracking-widest text-[#EAE1DB] opacity-50 hover:text-[#F2CA50] transition-colors" href="#">Compliance</a>
      </div>
    </footer>
  )
}

function Layout({ children, session }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar session={session} />
      <main className="flex-1 ml-64 p-12 bg-surface min-h-screen">{children}<PanelFooter /></main>
    </div>
  )
}

function DashboardPage({ session }) {
  const [stats, setStats] = useState({
    totalFunerarias: 0,
    assinaturasAtivas: 0,
    receitaMensal: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function carregarStats() {
      try {
        // Total de funerárias
        const { count: totalFunerarias } = await supabase
          .from('funerarias')
          .select('*', { count: 'exact', head: true })

        // Assinaturas ativas (simulação baseada em funerárias ativas)
        // Se não houver tabela de assinaturas, vamos usar 80% das funerárias como ativas
        const assinaturasAtivas = Math.floor((totalFunerarias || 0) * 0.8)

        // Receita mensal (zerado até configurar sistema de assinaturas)
        const receitaMensal = 0

        setStats({
          totalFunerarias: totalFunerarias || 0,
          assinaturasAtivas,
          receitaMensal
        })
      } catch (err) {
        console.error('Erro ao carregar estatísticas:', err)
      } finally {
        setLoading(false)
      }
    }

    carregarStats()
  }, [])

  const cardsData = [
    ['account_balance', 'Total de Funerárias', stats.totalFunerarias.toLocaleString('pt-BR'), '+12%'],
    ['verified_user', 'Assinaturas Ativas', stats.assinaturasAtivas.toLocaleString('pt-BR'), '+5%'],
    ['payments', 'Receita Mensal', `R$ ${stats.receitaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}k`, '+24%']
  ]

  return (
    <Layout session={session}>
      <header className="mb-16">
        <div>
          <h2 className="text-4xl font-headline italic text-[#f2ca50] mb-2">Dashboard</h2>
          <p className="text-[#d0c5af] max-w-xl font-body text-lg">Bem-vindo ao painel de controle da VIRAR. Monitore o crescimento e a gestão das parcerias institucionais.</p>
        </div>
      </header>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {loading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="bg-[#1f1b18] p-8 rounded-xl border border-[#4d4635]/20 animate-pulse">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-[#393430] rounded-lg"></div>
                <div className="w-16 h-6 bg-[#393430] rounded"></div>
              </div>
              <div className="h-4 bg-[#393430] rounded w-20 mb-2"></div>
              <div className="h-8 bg-[#393430] rounded w-32"></div>
            </div>
          ))
        ) : (
          cardsData.map(([icon, label, value, badge]) => (
            <div key={label} className="bg-[#1f1b18] p-8 rounded-xl border border-[#4d4635]/20">
              <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-[#f2ca50] text-3xl">{icon}</span>
                <span className="text-xs font-bold text-[#f2ca50] px-2 py-1 bg-[#f2ca50]/10 rounded tracking-wider">{badge}</span>
              </div>
              <h3 className="text-[#d0c5af] font-label text-xs uppercase tracking-[0.2em] mb-1">{label}</h3>
              <p className="text-4xl font-headline font-bold text-[#eae1db]">{value}</p>
            </div>
          ))
        )}
      </section>
      <section className="bg-[#1f1b18] rounded-xl overflow-hidden border border-[#4d4635]/20">
        <div className="px-8 py-6 border-b border-[#4d4635]/20 flex justify-between items-center">
          <h3 className="text-xl font-headline text-[#eae1db]">Últimas Funerárias Cadastradas</h3>
          <a className="text-xs font-bold text-[#f2ca50] uppercase tracking-widest hover:underline transition-all" href="#">Ver Todas</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#393430]/30">
              <tr>
                {['Instituição', 'Cidade/UF', 'Plano', 'Status', 'Ações'].map((h) => <th key={h} className="px-8 py-4 text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest">{h}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4d4635]/20">
              {[
                ['S', 'Memorial Santa Luzia', 'São Paulo, SP', 'PREMIUM GOLD', 'Ativo'],
                ['V', 'Vale do Silêncio', 'Curitiba, PR', 'ESSENTIAL', 'Pendente'],
                ['E', 'Eterno Descanso Ltda', 'Salvador, BA', 'PLATINUM PLUS', 'Ativo']
              ].map((row) => (
                <tr key={row[1]} className="hover:bg-[#393430]/20 transition-colors">
                  <td className="px-8 py-6"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded bg-[#f2ca50]/10 flex items-center justify-center text-[#f2ca50] font-serif italic">{row[0]}</div><span className="font-bold text-[#eae1db]">{row[1]}</span></div></td>
                  <td className="px-8 py-6 text-sm text-[#d0c5af]">{row[2]}</td>
                  <td className="px-8 py-6"><span className="px-3 py-1 bg-[#f2ca50]/10 text-[#f2ca50] text-[10px] font-bold rounded-full border border-[#f2ca50]/20">{row[3]}</span></td>
                  <td className="px-8 py-6"><div className="flex items-center gap-2"><span className={`w-1.5 h-1.5 rounded-full ${row[4] === 'Ativo' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span><span className="text-xs text-[#eae1db]">{row[4]}</span></div></td>
                  <td className="px-8 py-6 text-right"><button className="material-symbols-outlined text-[#d0c5af] hover:text-[#f2ca50] transition-colors">more_vert</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  )
}

function FunerariasPage({ session }) {
  const [funerarias, setFunerarias] = useState([]);
  const [filteredFunerarias, setFilteredFunerarias] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    telefone: '',
    email: '',
    site: '',
    rua_avenida: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
    dias_semana: '',
    horario_abertura: '',
    horario_fechamento: '',
    servicos: [],
    imagem: '',
    categoria_id: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [selectedFuneraria, setSelectedFuneraria] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  async function handleDeleteFuneraria(id) {
    if (!window.confirm('Tem certeza que deseja excluir esta funerária? Esta ação não pode ser desfeita.')) return;
    setDeletingId(id);
    try {
      const { error } = await supabase.from('funerarias').delete().eq('id', id);
      if (error) throw error;
      const { data: newData } = await supabase.from('funerarias').select('*');
      setFunerarias(newData || []);
      setFilteredFunerarias(newData || []);
    } catch (err) {
      alert('Erro ao excluir funerária: ' + err.message);
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    async function carregarDados() {
      try {
        // Carregar funerárias
        const { data: funerariasData, error: funerariasError } = await supabase
          .from('funerarias')
          .select('*');
        
        if (funerariasError) {
          console.error('Erro ao carregar funerárias:', funerariasError);
          return;
        }
        
        // Carregar serviços
        const { data: servicosData, error: servicosError } = await supabase
          .from('servicos')
          .select('*');
        
        if (servicosError) {
          console.error('Erro ao carregar serviços:', servicosError);
          return;
        }
        
        // Carregar categorias
        const { data: categoriasData } = await supabase
          .from('categorias')
          .select('*')
          .order('id');

        setFunerarias(funerariasData || []);
        setFilteredFunerarias(funerariasData || []);
        setServicos(servicosData || []);
        setCategorias(categoriasData || []);
      } catch (err) {
        console.error('Erro ao processar dados:', err);
      } finally {
        setLoading(false);
      }
    }

    carregarDados();
    
    // Auto-recarregar a cada 10 segundos
    const interval = setInterval(carregarDados, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Filtrar funerárias baseado no termo de busca e região
    let filtered = funerarias;
    
    // Filtrar por termo de busca
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(funeraria =>
        funeraria.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        funeraria.cidade?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        funeraria.estado?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        funeraria.bairro?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filtrar por região (estado)
    if (selectedRegion !== '') {
      filtered = filtered.filter(funeraria =>
        funeraria.estado === selectedRegion
      );
    }
    
    setFilteredFunerarias(filtered);
  }, [searchTerm, selectedRegion, funerarias]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleRegionChange = (e) => {
    setSelectedRegion(e.target.value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedRegion('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServicosChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setFormData(prev => ({
      ...prev,
      servicos: selectedOptions
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validar tipo de arquivo
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione apenas arquivos de imagem.');
      return;
    }

    // Validar tamanho (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('A imagem deve ter no máximo 5MB.');
      return;
    }

    try {
      const fileName = `funerarias/funeraria-${Date.now()}-${file.name}`;
      const { data, error } = await supabase.storage
        .from('images')
        .upload(fileName, file);

      if (error) {
        console.error('Erro ao fazer upload:', error);
        alert('Erro ao fazer upload da imagem: ' + error.message);
        return;
      }

      // Obter URL pública da imagem
      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(fileName);

      setFormData(prev => ({
        ...prev,
        imagem: publicUrl
      }));
    } catch (err) {
      console.error('Erro no upload:', err);
      alert('Erro ao fazer upload da imagem.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const { data, error } = await supabase
        .from('funerarias')
        .insert([{
          ...formData,
          horario_abertura: formData.horario_abertura || null,
          horario_fechamento: formData.horario_fechamento || null
        }])
        .select();

      if (error) {
        console.error('Erro ao cadastrar funerária:', error);
        alert('Erro ao cadastrar funerária: ' + error.message);
        return;
      }

      // Recarregar a lista de funerárias
      const { data: newData } = await supabase
        .from('funerarias')
        .select('*');
      
      setFunerarias(newData || []);
      setFilteredFunerarias(newData || []);
      
      // Fechar modal e limpar formulário
      setShowModal(false);
      setFormData({
        nome: '',
        descricao: '',
        telefone: '',
        email: '',
        site: '',
        rua_avenida: '',
        numero: '',
        bairro: '',
        cidade: '',
        estado: '',
        dias_semana: '',
        horario_abertura: '',
        horario_fechamento: '',
        servicos: [],
        imagem: ''
      });
      
      alert('Funerária cadastrada com sucesso!');
    } catch (err) {
      console.error('Erro ao processar cadastro:', err);
      alert('Erro ao processar cadastro: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Obter estados únicos das funerárias para o filtro
  const uniqueStates = [...new Set(funerarias.map(f => f.estado).filter(Boolean))].sort();

  return (
    <Layout session={session}>
      <div className="max-w-7xl">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl font-headline italic text-[#f2ca50]">Funerárias</h2>
            <p className="text-[#d0c5af] max-w-xl font-light leading-relaxed">Administre a rede de parceiros e santuários digitais. Garanta a excelência no atendimento e a integridade das homenagens prestadas.</p>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] px-8 py-3 rounded-md font-label font-bold text-sm tracking-wide shadow-xl flex items-center gap-2 hover:scale-[1.02] transition-transform"
          >
            <span className="material-symbols-outlined text-sm">add</span>Nova Funerária
          </button>
        </div>
        <section className="bg-[#1f1b18] rounded-xl p-6 mb-8 flex flex-wrap items-center gap-6">
          <div className="flex-1 min-w-[300px] relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#99907c] text-lg">search</span>
            <input 
              className="w-full bg-[#393430] border-none rounded-sm pl-12 py-3 text-sm text-[#eae1db] placeholder:text-[#d0c5af]/40" 
              placeholder="Buscar por nome, cidade, bairro ou estado..." 
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          <div className="w-64 relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#99907c] text-lg">location_on</span>
            <select 
              className="w-full bg-[#393430] border-none rounded-sm pl-12 py-3 text-sm text-[#eae1db] appearance-none"
              value={selectedRegion}
              onChange={handleRegionChange}
            >
              <option value="">Todas as Regiões</option>
              {uniqueStates.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={clearFilters}
            className="px-6 py-3 text-[#e9c349] font-label text-sm font-semibold hover:bg-[#2e2926] transition-colors"
          >
            Limpar Filtros
          </button>
        </section>
        <div className="bg-[#231f1c] rounded-xl overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead><tr className="bg-[#2e2926] text-[10px] uppercase tracking-[0.2em] text-[#d0c5af] font-bold"><th className="px-8 py-5 font-medium">Nome do Estabelecimento</th><th className="px-8 py-5 font-medium">Cidade/UF</th><th className="px-8 py-5 font-medium">Contato</th><th className="px-8 py-5 font-medium">Status</th><th className="px-8 py-5 font-medium text-right">Ações</th></tr></thead>
            <tbody className="divide-y divide-[#4d4635]/20">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-[#d0c5af]">
                    Carregando funerárias...
                  </td>
                </tr>
              ) : filteredFunerarias.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-[#d0c5af]">
                    {searchTerm || selectedRegion ? 'Nenhuma funerária encontrada para os filtros aplicados.' : 'Nenhuma funerária cadastrada no momento.'}
                  </td>
                </tr>
              ) : (
                filteredFunerarias.map((funeraria) => (
                  <tr key={funeraria.id} className="group hover:bg-[#1f1b18] transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-[#393430] rounded-lg flex items-center justify-center text-[#e9c349] overflow-hidden">
                          {funeraria.imagem ? (
                            <img 
                              src={funeraria.imagem} 
                              alt={funeraria.nome}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="material-symbols-outlined">account_balance</span>
                          )}
                        </div>
                        <div>
                          <p className="font-headline text-lg text-[#eae1db]">{funeraria.nome || 'Nome não informado'}</p>
                          <p className="text-xs text-[#d0c5af]">ID: {funeraria.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-medium text-[#eae1db]/80">{funeraria.cidade}, {funeraria.estado}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-[#d0c5af]">
                          <span className="material-symbols-outlined text-sm">phone</span>
                          {funeraria.telefone || 'Não informado'}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-[#d0c5af]">
                          <span className="material-symbols-outlined text-sm">email</span>
                          {funeraria.email || 'Não informado'}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        Ativo
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setSelectedFuneraria(funeraria)}
                          className="p-2 text-[#99907c] hover:text-[#f2ca50]"
                          title="Ver detalhes"
                        >
                          <span className="material-symbols-outlined text-lg">visibility</span>
                        </button>
                        <button className="p-2 text-[#99907c] hover:text-[#f2ca50]">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteFuneraria(funeraria.id)}
                          disabled={deletingId === funeraria.id}
                          className="p-2 text-[#99907c] hover:text-[#ffb4ab] transition-colors disabled:opacity-40"
                          title="Excluir"
                        >
                          <span className="material-symbols-outlined text-lg">
                            {deletingId === funeraria.id ? 'hourglass_empty' : 'delete'}
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Modal de Detalhes da Funerária */}
        {selectedFuneraria && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => setSelectedFuneraria(null)}>
            <div className="bg-[#1f1b18] rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              {/* Header */}
              <div className="relative h-40 bg-[#2e2926] rounded-t-xl overflow-hidden">
                {selectedFuneraria.imagem ? (
                  <img src={selectedFuneraria.imagem} alt={selectedFuneraria.nome} className="w-full h-full object-cover opacity-40" />
                ) : null}
                <div className="absolute inset-0 flex items-end p-6 gap-5">
                  <div className="w-20 h-20 rounded-xl bg-[#393430] border-2 border-[#f2ca50]/40 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {selectedFuneraria.imagem ? (
                      <img src={selectedFuneraria.imagem} alt={selectedFuneraria.nome} className="w-full h-full object-cover" />
                    ) : (
                      <span className="material-symbols-outlined text-[#f2ca50] text-4xl">account_balance</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl font-headline text-[#f2ca50] truncate">{selectedFuneraria.nome}</h3>
                    <p className="text-sm text-[#d0c5af]">{selectedFuneraria.cidade}, {selectedFuneraria.estado}</p>
                  </div>
                  <button onClick={() => setSelectedFuneraria(null)} className="text-[#d0c5af] hover:text-[#eae1db] flex-shrink-0">
                    <span className="material-symbols-outlined text-2xl">close</span>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Descrição */}
                {selectedFuneraria.descricao && (
                  <div>
                    <p className="text-xs font-bold text-[#d0c5af] uppercase tracking-widest mb-2">Sobre</p>
                    <p className="text-sm text-[#eae1db] leading-relaxed">{selectedFuneraria.descricao}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Contato */}
                  <div className="bg-[#2e2926] rounded-xl p-5 space-y-3">
                    <p className="text-xs font-bold text-[#d0c5af] uppercase tracking-widest">Contato</p>
                    {selectedFuneraria.telefone && (
                      <div className="flex items-center gap-3 text-sm text-[#eae1db]">
                        <span className="material-symbols-outlined text-[#f2ca50] text-base">phone</span>
                        {selectedFuneraria.telefone}
                      </div>
                    )}
                    {selectedFuneraria.email && (
                      <div className="flex items-center gap-3 text-sm text-[#eae1db]">
                        <span className="material-symbols-outlined text-[#f2ca50] text-base">email</span>
                        {selectedFuneraria.email}
                      </div>
                    )}
                    {selectedFuneraria.site && (
                      <div className="flex items-center gap-3 text-sm text-[#eae1db]">
                        <span className="material-symbols-outlined text-[#f2ca50] text-base">language</span>
                        <a href={selectedFuneraria.site.startsWith('http') ? selectedFuneraria.site : `https://${selectedFuneraria.site}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#f2ca50] transition-colors underline underline-offset-2">{selectedFuneraria.site}</a>
                      </div>
                    )}
                    {!selectedFuneraria.telefone && !selectedFuneraria.email && !selectedFuneraria.site && (
                      <p className="text-xs text-[#d0c5af]/50">Nenhum contato informado</p>
                    )}
                  </div>

                  {/* Endereço */}
                  <div className="bg-[#2e2926] rounded-xl p-5 space-y-3">
                    <p className="text-xs font-bold text-[#d0c5af] uppercase tracking-widest">Localização</p>
                    <div className="flex items-start gap-3 text-sm text-[#eae1db]">
                      <span className="material-symbols-outlined text-[#f2ca50] text-base mt-0.5">location_on</span>
                      <div className="space-y-0.5">
                        {selectedFuneraria.rua_avenida && (
                          <p>{selectedFuneraria.rua_avenida}{selectedFuneraria.numero ? `, ${selectedFuneraria.numero}` : ''}</p>
                        )}
                        {selectedFuneraria.bairro && <p>{selectedFuneraria.bairro}</p>}
                        <p>{selectedFuneraria.cidade} — {selectedFuneraria.estado}</p>
                      </div>
                    </div>
                  </div>

                  {/* Horário */}
                  {(selectedFuneraria.dias_semana || selectedFuneraria.horario_abertura) && (
                    <div className="bg-[#2e2926] rounded-xl p-5 space-y-3">
                      <p className="text-xs font-bold text-[#d0c5af] uppercase tracking-widest">Funcionamento</p>
                      {selectedFuneraria.dias_semana && (
                        <div className="flex items-center gap-3 text-sm text-[#eae1db]">
                          <span className="material-symbols-outlined text-[#f2ca50] text-base">calendar_month</span>
                          {selectedFuneraria.dias_semana}
                        </div>
                      )}
                      {selectedFuneraria.horario_abertura && selectedFuneraria.horario_fechamento && (
                        <div className="flex items-center gap-3 text-sm text-[#eae1db]">
                          <span className="material-symbols-outlined text-[#f2ca50] text-base">schedule</span>
                          {selectedFuneraria.horario_abertura?.slice(0, 5)} às {selectedFuneraria.horario_fechamento?.slice(0, 5)}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Status */}
                  <div className="bg-[#2e2926] rounded-xl p-5 space-y-3">
                    <p className="text-xs font-bold text-[#d0c5af] uppercase tracking-widest">Status</p>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                      <span className="text-sm text-emerald-400 font-semibold">Ativo</span>
                    </div>
                    <p className="text-xs text-[#d0c5af]">ID: {selectedFuneraria.id}</p>
                  </div>
                </div>

                {/* Serviços */}
                {selectedFuneraria.servicos && selectedFuneraria.servicos.length > 0 && (
                  <div>
                    <p className="text-xs font-bold text-[#d0c5af] uppercase tracking-widest mb-3">Serviços Oferecidos</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedFuneraria.servicos.map((s, i) => (
                        <span key={i} className="px-3 py-1.5 bg-[#f2ca50]/10 border border-[#f2ca50]/20 text-[#f2ca50] text-xs font-semibold rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Modal de Cadastro de Funerária */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1f1b18] rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-[#4d4635]/20">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-headline text-[#f2ca50]">Cadastrar Nova Funerária</h3>
                  <button 
                    onClick={() => setShowModal(false)}
                    className="text-[#d0c5af] hover:text-[#eae1db]"
                  >
                    <span className="material-symbols-outlined text-2xl">close</span>
                  </button>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Informações Básicas */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-[#eae1db]">Informações Básicas</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Nome *</label>
                      <input
                        type="text"
                        name="nome"
                        value={formData.nome}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="Nome da funerária"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Categoria</label>
                      <select
                        name="categoria_id"
                        value={formData.categoria_id}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                      >
                        <option value="">Selecione uma categoria</option>
                        {categorias.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.nome}</option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Descrição</label>
                      <textarea
                        name="descricao"
                        value={formData.descricao}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="Descrição da funerária"
                      />
                    </div>
                  </div>
                </div>

                {/* Imagem */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-[#eae1db]">Imagem da Funerária</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Foto da Funerária</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50] file:mr-4 file:py-1 file:px-3 file:rounded-sm file:border-0 file:text-sm file:font-medium file:bg-[#f2ca50] file:text-[#554300] hover:file:bg-[#d4af37]"
                      />
                      <p className="text-xs text-[#d0c5af] mt-1">Formatos aceitos: JPG, PNG, GIF. Tamanho máximo: 5MB</p>
                    </div>
                    {formData.imagem && (
                      <div className="mt-4">
                        <p className="text-sm font-medium text-[#d0c5af] mb-2">Pré-visualização:</p>
                        <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-[#4d4635]/20">
                          <img 
                            src={formData.imagem} 
                            alt="Preview da funerária" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, imagem: '' }))}
                          className="mt-2 text-xs text-[#ffb4ab] hover:text-[#ff6b6b] transition-colors"
                        >
                          Remover imagem
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contato */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-[#eae1db]">Contato</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Telefone</label>
                      <input
                        type="text"
                        name="telefone"
                        value={formData.telefone}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="(00) 0000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">E-mail</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="email@funeraria.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Site</label>
                      <input
                        type="text"
                        name="site"
                        value={formData.site}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="www.funeraria.com.br"
                      />
                    </div>
                  </div>
                </div>

                {/* Endereço */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-[#eae1db]">Endereço</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Rua/Avenida *</label>
                      <input
                        type="text"
                        name="rua_avenida"
                        value={formData.rua_avenida}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="Nome da rua ou avenida"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Número</label>
                      <input
                        type="text"
                        name="numero"
                        value={formData.numero}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="123"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Bairro</label>
                      <input
                        type="text"
                        name="bairro"
                        value={formData.bairro}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="Nome do bairro"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Cidade *</label>
                      <input
                        type="text"
                        name="cidade"
                        value={formData.cidade}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="Nome da cidade"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Estado *</label>
                      <input
                        type="text"
                        name="estado"
                        value={formData.estado}
                        onChange={handleInputChange}
                        required
                        maxLength={2}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="SP"
                      />
                    </div>
                  </div>
                </div>

                {/* Horário de Funcionamento */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-[#eae1db]">Horário de Funcionamento</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Dias da Semana</label>
                      <input
                        type="text"
                        name="dias_semana"
                        value={formData.dias_semana}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                        placeholder="Segunda a Sábado"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Horário de Abertura</label>
                      <input
                        type="time"
                        name="horario_abertura"
                        value={formData.horario_abertura}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#d0c5af] mb-2">Horário de Fechamento</label>
                      <input
                        type="time"
                        name="horario_fechamento"
                        value={formData.horario_fechamento}
                        onChange={handleInputChange}
                        className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                      />
                    </div>
                  </div>
                </div>

                {/* Serviços */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-[#eae1db]">Serviços</h4>
                  <div>
                    <label className="block text-sm font-medium text-[#d0c5af] mb-2">Selecione os Serviços</label>
                    <select
                      multiple
                      value={formData.servicos}
                      onChange={handleServicosChange}
                      className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                      size={6}
                    >
                      {servicos.length === 0 ? (
                        <option value="" disabled>Nenhum serviço disponível</option>
                      ) : (
                        servicos.map(servico => (
                          <option key={servico.id} value={servico.nome}>
                            {servico.nome}
                          </option>
                        ))
                      )}
                    </select>
                    <p className="text-xs text-[#d0c5af] mt-1">
                      Segure Ctrl (ou Cmd no Mac) para selecionar múltiplos serviços. 
                      {servicos.length === 0 && (
                        <span className="text-[#ffb4ab]"> Cadastre serviços na página "Serviços" primeiro.</span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Botões de Ação */}
                <div className="flex justify-end gap-4 pt-6 border-t border-[#4d4635]/20">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-6 py-2 border border-[#4d4635]/20 text-[#d0c5af] rounded-sm hover:bg-[#393430] transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2 bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] rounded-sm font-semibold hover:scale-[1.02] transition-transform disabled:opacity-50"
                  >
                    {submitting ? 'Cadastrando...' : 'Cadastrar Funerária'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

function ServicosPage({ session }) {
  const [servicos, setServicos] = useState([]);
  const [filteredServicos, setFilteredServicos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    categoria: '',
    status: 'Ativo'
  });
  const [submitting, setSubmitting] = useState(false);
  const [categoriasOpcoes, setCategoriasOpcoes] = useState([]);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    async function carregarServicos() {
      try {
        const { data, error } = await supabase
          .from('servicos')
          .select('*');
        
        const { data: catData } = await supabase
          .from('categorias')
          .select('id, nome')
          .order('id');
        setCategoriasOpcoes(catData || []);
        
        if (error) {
          console.error('Erro ao carregar serviços:', error);
          return;
        }
        
        setServicos(data || []);
        setFilteredServicos(data || []);
      } catch (err) {
        console.error('Erro ao processar dados:', err);
      } finally {
        setLoading(false);
      }
    }

    carregarServicos();
    
    // Auto-recarregar a cada 10 segundos
    const interval = setInterval(carregarServicos, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Filtrar serviços baseado no termo de busca
    if (searchTerm.trim() === '') {
      setFilteredServicos(servicos);
    } else {
      const filtered = servicos.filter(servico =>
        servico.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        servico.categoria?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredServicos(filtered);
    }
  }, [searchTerm, servicos]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  const handleDeleteServico = async (servicoId) => {
    if (!window.confirm('Tem certeza que deseja excluir este serviço? Esta ação não pode ser desfeita.')) {
      return;
    }

    setDeletingId(servicoId);

    try {
      const { error } = await supabase
        .from('servicos')
        .delete()
        .eq('id', servicoId);

      if (error) {
        console.error('Erro ao excluir serviço:', error);
        alert('Erro ao excluir serviço: ' + error.message);
        return;
      }

      const { data: newData } = await supabase
        .from('servicos')
        .select('*');

      setServicos(newData || []);
      setFilteredServicos(newData || []);
    } catch (err) {
      console.error('Erro ao processar exclusão:', err);
      alert('Erro ao processar exclusão: ' + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const { data, error } = await supabase
        .from('servicos')
        .insert([{
          ...formData,
          preco: null
        }])
        .select();

      if (error) {
        console.error('Erro ao cadastrar serviço:', error);
        alert('Erro ao cadastrar serviço: ' + error.message);
        return;
      }

      // Recarregar a lista de serviços
      const { data: newData } = await supabase
        .from('servicos')
        .select('*');
      
      setServicos(newData || []);
      setFilteredServicos(newData || []);
      
      // Fechar modal e limpar formulário
      setShowModal(false);
      setFormData({
        nome: '',
        categoria: '',
        status: 'Ativo'
      });
      
      alert('Serviço cadastrado com sucesso!');
    } catch (err) {
      console.error('Erro ao processar cadastro:', err);
      alert('Erro ao processar cadastro: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Obter categorias únicas dos serviços
  const uniqueCategories = [...new Set(servicos.map(s => s.categoria).filter(Boolean))].sort();

  return (
    <Layout session={session}>
      <header className="flex justify-between items-end mb-16">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-headline italic text-[#f2ca50] mb-2">Serviços</h2>
          <p className="text-[#d0c5af] max-w-md">Configure e monitore a oferta de serviços em todas as unidades da VIRAR.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="premium-gradient text-[#554300] px-6 py-3 rounded-md flex items-center gap-2 font-bold text-sm shadow-lg active:scale-95"
        >
          <span className="material-symbols-outlined text-lg">add</span>Adicionar Serviço
        </button>
      </header>
      
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          ['Total Serviços', servicos.length, '#1f1b18'],
          ['Ativos', servicos.filter(s => s.status === 'Ativo').length, '#1f1b18'],
          ['Em Pausa', servicos.filter(s => s.status === 'Em Pausa').length, '#1f1b18'],
          ['Inativos', servicos.filter(s => s.status === 'Inativo').length, '#1f1b18']
        ].map((s, i) => (
          <div key={s[0]} className={`${s[2]} p-6 rounded-lg`}>
            <p className="text-xs text-[#eae1db]/50 uppercase tracking-widest mb-2 font-bold">{s[0]}</p>
            <h3 className="text-3xl font-headline text-[#f2ca50]">{s[1]}</h3>
          </div>
        ))}
      </section>
      
      <div className="bg-[#1f1b18] rounded-lg overflow-hidden border border-[#4d4635]/20">
        <div className="p-6 flex justify-between items-center bg-[#2e2926]/40 border-b border-[#4d4635]/20">
          <div className="flex items-center gap-4 bg-[#393430] px-4 py-2 rounded-sm border border-[#4d4635]/20 min-w-[320px]">
            <span className="material-symbols-outlined text-[#d0c5af] text-sm">search</span>
            <input 
              className="bg-transparent border-none text-sm text-[#eae1db] w-full p-0 placeholder:text-[#d0c5af]/50" 
              placeholder="Filtrar serviços..." 
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          <button 
            onClick={clearSearch}
            className="px-4 py-2 text-xs text-[#e9c349] hover:bg-[#393430] transition-colors rounded-sm"
          >
            Limpar
          </button>
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[#eae1db]/40 text-[11px] uppercase tracking-[0.15em] border-b border-[#4d4635]/20">
              <th className="px-8 py-5 font-bold">Serviço</th>
              <th className="px-8 py-5 font-bold">Categoria</th>
              <th className="px-8 py-5 font-bold text-center">Status</th>
              <th className="px-8 py-5 font-bold text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#4d4635]/10">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-8 py-12 text-center text-[#d0c5af]">
                  Carregando serviços...
                </td>
              </tr>
            ) : filteredServicos.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-8 py-12 text-center text-[#d0c5af]">
                  {searchTerm ? 'Nenhum serviço encontrado para esta busca.' : 'Nenhum serviço cadastrado no momento.'}
                </td>
              </tr>
            ) : (
              filteredServicos.map((servico) => (
                <tr key={servico.id} className="hover:bg-[#2e2926]/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div>
                      <p className="font-headline text-[#eae1db] text-lg">{servico.nome}</p>
                      <p className="text-xs text-[#d0c5af] font-medium">Ref: SRV-{String(servico.id).padStart(3, '0')}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs text-[#f2ca50] bg-[#f2ca50]/10 px-2 py-1 rounded-sm border border-[#f2ca50]/20 font-medium">
                      {servico.categoria || 'Não definida'}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      servico.status === 'Ativo' 
                        ? 'text-[#4ADE80] bg-[#4ADE80]/5 border-[#4ADE80]/20' 
                        : 'text-[#F2CA50] bg-[#F2CA50]/5 border-[#F2CA50]/20'
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${
                        servico.status === 'Ativo' ? 'bg-[#4ADE80]' : 'bg-[#F2CA50]'
                      }`}></span>
                      {servico.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-[#d0c5af] hover:text-[#f2ca50]">
                        <span className="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteServico(servico.id)}
                        disabled={deletingId === servico.id}
                        className="p-2 text-[#d0c5af] hover:text-[#ffb4ab] transition-colors disabled:opacity-40"
                        title="Excluir"
                      >
                        <span className="material-symbols-outlined text-xl">{deletingId === servico.id ? 'hourglass_empty' : 'delete'}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal de Cadastro de Serviço */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1f1b18] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[#4d4635]/20">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-headline text-[#f2ca50]">Cadastrar Novo Serviço</h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-[#d0c5af] hover:text-[#eae1db]"
                >
                  <span className="material-symbols-outlined text-2xl">close</span>
                </button>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Informações Básicas */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-[#eae1db]">Informações Básicas</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#d0c5af] mb-2">Nome do Serviço *</label>
                    <input
                      type="text"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                      placeholder="Nome do serviço"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#d0c5af] mb-2">Categoria</label>
                    <select
                      name="categoria"
                      value={formData.categoria}
                      onChange={handleInputChange}
                      className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                    >
                      <option value="">Selecione uma categoria</option>
                      {categoriasOpcoes.map(cat => (
                        <option key={cat.id} value={cat.nome}>{cat.nome}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Informações Comerciais */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-[#eae1db]">Informações Comerciais</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#d0c5af] mb-2">Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                    >
                      <option value="Ativo">Ativo</option>
                      <option value="Em Pausa">Em Pausa</option>
                      <option value="Inativo">Inativo</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex justify-end gap-4 pt-6 border-t border-[#4d4635]/20">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2 border border-[#4d4635]/20 text-[#d0c5af] rounded-sm hover:bg-[#393430] transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] rounded-sm font-semibold hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {submitting ? 'Cadastrando...' : 'Cadastrar Serviço'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}

function RegioesPage({ session }) {
  const [regioes, setRegioes] = useState([]);
  const [filteredRegioes, setFilteredRegioes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingRegiao, setEditingRegiao] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    tipo: 'estado',
    parent_id: '',
    estado: '',
    codigo_ibge: '',
    status: 'ativo'
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    carregarRegioes();
  }, []);

  useEffect(() => {
    // Filtrar regiões baseado no termo de busca
    let filtered = regioes;
    
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(regiao =>
        regiao.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        regiao.estado?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        regiao.tipo?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredRegioes(filtered);
  }, [searchTerm, regioes]);

  const carregarRegioes = async () => {
    try {
      const { data, error } = await supabase
        .from('regioes')
        .select('*')
        .order('tipo', { ascending: true })
        .order('nome', { ascending: true });
      
      if (error) {
        console.error('Erro ao carregar regiões:', error);
        return;
      }
      
      setRegioes(data || []);
      setFilteredRegioes(data || []);
    } catch (err) {
      console.error('Erro ao processar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      if (editingRegiao) {
        // Atualizar região existente
        const { error } = await supabase
          .from('regioes')
          .update({
            ...formData,
            parent_id: formData.parent_id || null,
            updated_at: new Date().toISOString()
          })
          .eq('id', editingRegiao.id);

        if (error) {
          console.error('Erro ao atualizar região:', error);
          alert('Erro ao atualizar região: ' + error.message);
          return;
        }

        alert('Região atualizada com sucesso!');
      } else {
        // Inserir nova região
        const { error } = await supabase
          .from('regioes')
          .insert([{
            ...formData,
            parent_id: formData.parent_id || null
          }]);

        if (error) {
          console.error('Erro ao cadastrar região:', error);
          alert('Erro ao cadastrar região: ' + error.message);
          return;
        }

        alert('Região cadastrada com sucesso!');
      }

      // Recarregar a lista
      await carregarRegioes();
      
      // Fechar modal e limpar formulário
      setShowModal(false);
      setEditingRegiao(null);
      setFormData({
        nome: '',
        tipo: 'estado',
        parent_id: '',
        estado: '',
        codigo_ibge: '',
        status: 'ativo'
      });
    } catch (err) {
      console.error('Erro ao processar operação:', err);
      alert('Erro ao processar operação: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (regiao) => {
    setEditingRegiao(regiao);
    setFormData({
      nome: regiao.nome || '',
      tipo: regiao.tipo || 'estado',
      parent_id: regiao.parent_id || '',
      estado: regiao.estado || '',
      codigo_ibge: regiao.codigo_ibge || '',
      status: regiao.status || 'ativo'
    });
    setShowModal(true);
  };

  const handleDelete = async (regiaoId) => {
    if (!confirm('Tem certeza que deseja excluir esta região? Esta ação não pode ser desfeita.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('regioes')
        .delete()
        .eq('id', regiaoId);

      if (error) {
        console.error('Erro ao excluir região:', error);
        alert('Erro ao excluir região: ' + error.message);
        return;
      }

      alert('Região excluída com sucesso!');
      await carregarRegioes();
    } catch (err) {
      console.error('Erro ao processar exclusão:', err);
      alert('Erro ao processar exclusão: ' + err.message);
    }
  };

  const openModal = () => {
    setEditingRegiao(null);
    setFormData({
      nome: '',
      tipo: 'estado',
      parent_id: '',
      estado: '',
      codigo_ibge: '',
      status: 'ativo'
    });
    setShowModal(true);
  };

  // Obter regiões pai para o select
  const parentRegioes = regioes.filter(r => r.tipo === 'estado' || r.tipo === 'cidade');
  
  // Agrupar regiões por tipo para exibição hierárquica
  const estados = regioes.filter(r => r.tipo === 'estado');
  const cidades = regioes.filter(r => r.tipo === 'cidade');
  const bairros = regioes.filter(r => r.tipo === 'bairro');

  // Estatísticas
  const stats = {
    estados: estados.length,
    cidades: cidades.length,
    bairros: bairros.length,
    totalParceiros: regioes.reduce((sum, r) => sum + (r.parceiros_count || 0), 0)
  };

  return (
    <Layout session={session}>
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
        <div>
          <h2 className="text-4xl font-headline italic text-[#f2ca50] mb-2">Regiões</h2>
          <p className="text-[#d0c5af] font-body text-sm max-w-md opacity-80 leading-relaxed">
            Gerencie a hierarquia geográfica e monitore a densidade de parceiros em cada localidade.
          </p>
        </div>
        <button 
          onClick={openModal}
          className="bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] font-bold px-6 py-3 rounded-md flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-transform"
        >
          <span className="material-symbols-outlined">add_location_alt</span>
          <span className="text-sm tracking-wide">Adicionar Região</span>
        </button>
      </header>

      {/* Stats Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[#1f1b18] p-6 rounded-lg border-l-2 border-[#f2ca50]/20">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-[#f2ca50] text-3xl">public</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#e9c349]">Estados Ativos</span>
          </div>
          <div className="text-3xl font-headline">{stats.estados}</div>
          <div className="text-xs text-[#d0c5af] mt-2">Cobertura em {Math.round((stats.estados / 27) * 100)}% do território</div>
        </div>
        <div className="bg-[#1f1b18] p-6 rounded-lg border-l-2 border-[#f2ca50]/20">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-[#f2ca50] text-3xl">location_city</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#e9c349]">Cidades</span>
          </div>
          <div className="text-3xl font-headline">{stats.cidades}</div>
          <div className="text-xs text-[#d0c5af] mt-2">Rede em expansão</div>
        </div>
        <div className="bg-[#1f1b18] p-6 rounded-lg border-l-2 border-[#f2ca50]/20">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-[#f2ca50] text-3xl">home_pin</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#e9c349]">Total de Parceiros</span>
          </div>
          <div className="text-3xl font-headline">{stats.totalParceiros}</div>
          <div className="text-xs text-[#d0c5af] mt-2">Funerárias credenciadas</div>
        </div>
      </section>

      {/* Tabela de Regiões */}
      <div className="bg-[#1f1b18] rounded-xl overflow-hidden shadow-2xl">
        <div className="p-6 bg-[#2e2926] border-b border-[#4d4635]/20 flex justify-between items-center">
          <h3 className="font-headline text-lg italic">Estrutura Hierárquica</h3>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm opacity-40">search</span>
            <input 
              className="bg-[#393430] border-none rounded-sm pl-10 text-xs w-64 text-[#eae1db] placeholder:opacity-30" 
              placeholder="Filtrar região..." 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-[#d0c5af]/60">
                <th className="px-8 py-5">Região / Localidade</th>
                <th className="px-8 py-5">Tipo</th>
                <th className="px-8 py-5">Parceiros</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="text-sm font-body">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-[#d0c5af]">
                    Carregando regiões...
                  </td>
                </tr>
              ) : filteredRegioes.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-[#d0c5af]">
                    {searchTerm ? 'Nenhuma região encontrada para os filtros aplicados.' : 'Nenhuma região cadastrada no momento.'}
                  </td>
                </tr>
              ) : (
                filteredRegioes.map((regiao) => (
                  <tr key={regiao.id} className="group border-t border-[#4d4635]/20 hover:bg-[#2e2926] transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        {regiao.tipo === 'cidade' && <span className="material-symbols-outlined text-[#f2ca50]/40 text-sm">subdirectory_arrow_right</span>}
                        {regiao.tipo === 'bairro' && <span className="material-symbols-outlined text-[#f2ca50]/20 text-xs">subdirectory_arrow_right</span>}
                        <span className={`font-semibold text-[#eae1db] ${regiao.tipo === 'bairro' ? 'text-sm opacity-80' : ''}`}>
                          {regiao.nome}
                          {regiao.estado && ` (${regiao.estado})`}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-[#d0c5af] capitalize">{regiao.tipo}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <span className="w-12 h-1.5 bg-[#393430] rounded-full overflow-hidden inline-block">
                          <span 
                            className="block h-full bg-[#f2ca50]" 
                            style={{ width: `${Math.min((regiao.parceiros_count || 0) / 5, 1) * 100}%` }}
                          ></span>
                        </span>
                        <span className="text-xs">{regiao.parceiros_count || 0}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-tighter ${
                        regiao.status === 'ativo' ? 'bg-[#f2ca50]/10 text-[#f2ca50]' :
                        regiao.status === 'em_expansao' ? 'bg-[#393430] text-[#d0c5af]' :
                        'bg-red-900/20 text-red-400'
                      }`}>
                        {regiao.status === 'em_expansao' ? 'Em Expansão' : 
                         regiao.status === 'ativo' ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleEdit(regiao)}
                          className="p-2 text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
                        >
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button 
                          onClick={() => handleDelete(regiao.id)}
                          className="p-2 text-[#d0c5af] hover:text-[#ffb4ab] transition-colors"
                        >
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Cadastro/Edição */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1f1b18] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[#4d4635]/20">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-headline text-[#f2ca50]">
                  {editingRegiao ? 'Editar Região' : 'Cadastrar Nova Região'}
                </h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-[#d0c5af] hover:text-[#eae1db]"
                >
                  <span className="material-symbols-outlined text-2xl">close</span>
                </button>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">Nome *</label>
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                    placeholder="Nome da região"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">Tipo *</label>
                  <select
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                  >
                    <option value="estado">Estado</option>
                    <option value="cidade">Cidade</option>
                    <option value="bairro">Bairro</option>
                  </select>
                </div>
              </div>

              {(formData.tipo === 'cidade' || formData.tipo === 'bairro') && (
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">
                    Região Pai {formData.tipo === 'cidade' ? '(Estado)' : '(Cidade)'}
                  </label>
                  <select
                    name="parent_id"
                    value={formData.parent_id}
                    onChange={handleInputChange}
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                  >
                    <option value="">Selecione uma região pai</option>
                    {parentRegioes
                      .filter(r => formData.tipo === 'cidade' ? r.tipo === 'estado' : r.tipo === 'cidade')
                      .map(regiao => (
                        <option key={regiao.id} value={regiao.id}>
                          {regiao.nome} {regiao.estado && `(${regiao.estado})`}
                        </option>
                      ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">Estado (Sigla)</label>
                  <input
                    type="text"
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
                    maxLength={2}
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                    placeholder="SP"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">Código IBGE</label>
                  <input
                    type="text"
                    name="codigo_ibge"
                    value={formData.codigo_ibge}
                    onChange={handleInputChange}
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                    placeholder="3550308"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#d0c5af] mb-2">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                >
                  <option value="ativo">Ativo</option>
                  <option value="em_expansao">Em Expansão</option>
                  <option value="inativo">Inativo</option>
                </select>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2 text-[#d0c5af] border border-[#4d4635]/20 rounded-sm hover:bg-[#393430] transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] font-semibold rounded-sm hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {submitting ? 'Salvando...' : (editingRegiao ? 'Atualizar' : 'Cadastrar')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}

function PlanosPage({ session }) {
  return (
    <Layout session={session}>
      <header className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-4xl font-headline italic text-[#f2ca50] mb-2">Planos de Assinatura</h2>
          <p className="text-[#d0c5af] font-body max-w-lg">Gerencie os pacotes de serviços, precificação e níveis de visibilidade para as funerárias parceiras do santuário.</p>
        </div>
        <button className="bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] px-6 py-3 rounded-md font-label font-bold text-sm flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-all">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
          Criar Novo Plano
        </button>
      </header>

      {/* Gateway Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-[#1f1b18] p-6 rounded-lg flex items-center justify-between backdrop-blur-md border border-[#4d4635]/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#393430] rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-[#f2ca50]">account_balance_wallet</span>
            </div>
            <div>
              <p className="text-xs font-label text-[#f2ca50] uppercase tracking-widest">Gateway Principal</p>
              <h3 className="text-lg font-headline text-[#eae1db]">Stripe Integration</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-green-900/20 text-green-400 rounded-full text-[10px] font-bold uppercase border border-green-500/20">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            Ativo
          </div>
        </div>
        <div className="bg-[#1f1b18] p-6 rounded-lg flex items-center justify-between backdrop-blur-md border border-[#4d4635]/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#393430] rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-[#f2ca50]">credit_card</span>
            </div>
            <div>
              <p className="text-xs font-label text-[#f2ca50] uppercase tracking-widest">Gateway Secundário</p>
              <h3 className="text-lg font-headline text-[#eae1db]">Mercado Pago</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-green-900/20 text-green-400 rounded-full text-[10px] font-bold uppercase border border-green-500/20">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            Conectado
          </div>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Plan Card: Econômico */}
        <div className="bg-[#1f1b18] flex flex-col rounded-lg overflow-hidden transition-all hover:bg-[#231f1c] hover:translate-y-[-4px] border border-[#4d4635]/20">
          <div className="p-8 border-b border-[#4d4635]/20">
            <div className="flex justify-between items-start mb-6">
              <span className="text-[10px] font-label font-bold tracking-[0.2em] text-[#d0c5af] uppercase px-3 py-1 bg-[#393430] rounded-full">Nível Bronze</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-label text-[#d0c5af]">PAUSADO</span>
                <div className="w-8 h-4 bg-[#4d4635]/20 rounded-full relative">
                  <div className="absolute left-1 top-1 w-2 h-2 bg-[#d0c5af] rounded-full"></div>
                </div>
              </div>
            </div>
            <h4 className="text-2xl font-headline mb-1 text-[#eae1db]">Econômico</h4>
            <div className="flex items-baseline gap-1 mt-4">
              <span className="text-[#d0c5af] font-serif">R$</span>
              <span className="text-4xl font-headline text-[#f2ca50]">249</span>
              <span className="text-[#d0c5af] font-label text-sm">/mês</span>
            </div>
          </div>
          <div className="p-8 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Assinantes Ativos</span>
              <span className="text-[#eae1db] font-bold">142</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Destaque na Busca</span>
              <span className="text-[#eae1db] font-bold">Baixo</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Comissão Portal</span>
              <span className="text-[#eae1db] font-bold">12%</span>
            </div>
          </div>
          <div className="mt-auto p-8 pt-0">
            <button className="w-full py-2 border border-[#4d4635]/30 text-xs font-bold uppercase tracking-widest text-[#eae1db] hover:bg-[#393430] transition-colors">
              Editar Detalhes
            </button>
          </div>
        </div>

        {/* Plan Card: Padrão */}
        <div className="bg-[#231f1c] flex flex-col rounded-lg overflow-hidden transition-all hover:bg-[#2e2926] ring-1 ring-[#f2ca50]/20 relative border border-[#4d4635]/20">
          <div className="absolute top-0 right-0 bg-[#f2ca50] px-4 py-1 text-[10px] font-bold text-[#554300] uppercase tracking-widest">Mais Popular</div>
          <div className="p-8 border-b border-[#4d4635]/20">
            <div className="flex justify-between items-start mb-6">
              <span className="text-[10px] font-label font-bold tracking-[0.2em] text-[#f2ca50] uppercase px-3 py-1 bg-[#f2ca50]/10 rounded-full">Nível Prata</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-label text-[#f2ca50]">ATIVO</span>
                <div className="w-8 h-4 bg-[#f2ca50]/30 rounded-full relative">
                  <div className="absolute right-1 top-1 w-2 h-2 bg-[#f2ca50] rounded-full"></div>
                </div>
              </div>
            </div>
            <h4 className="text-2xl font-headline mb-1 text-[#f2ca50]">Padrão</h4>
            <div className="flex items-baseline gap-1 mt-4">
              <span className="text-[#d0c5af] font-serif">R$</span>
              <span className="text-4xl font-headline text-[#f2ca50]">590</span>
              <span className="text-[#d0c5af] font-label text-sm">/mês</span>
            </div>
          </div>
          <div className="p-8 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Assinantes Ativos</span>
              <span className="text-[#eae1db] font-bold">389</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Destaque na Busca</span>
              <span className="text-[#eae1db] font-bold">Médio</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Comissão Portal</span>
              <span className="text-[#eae1db] font-bold">8%</span>
            </div>
          </div>
          <div className="mt-auto p-8 pt-0">
            <button className="w-full py-2 border border-[#f2ca50]/40 text-xs font-bold uppercase tracking-widest text-[#f2ca50] hover:bg-[#f2ca50]/5 transition-colors">
              Editar Detalhes
            </button>
          </div>
        </div>

        {/* Plan Card: Premium Gold */}
        <div className="bg-[#2e2926] flex flex-col rounded-lg overflow-hidden transition-all hover:brightness-110 shadow-2xl border border-[#4d4635]/20">
          <div className="h-1 bg-gradient-to-r from-[#f2ca50] to-[#d4af37]"></div>
          <div className="p-8 border-b border-[#4d4635]/20">
            <div className="flex justify-between items-start mb-6">
              <span className="text-[10px] font-label font-bold tracking-[0.2em] text-[#f2ca50] uppercase px-3 py-1 bg-[#f2ca50]/10 rounded-full">Nível Ouro</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-label text-[#f2ca50]">ATIVO</span>
                <div className="w-8 h-4 bg-[#f2ca50]/30 rounded-full relative">
                  <div className="absolute right-1 top-1 w-2 h-2 bg-[#f2ca50] rounded-full"></div>
                </div>
              </div>
            </div>
            <h4 className="text-2xl font-headline mb-1 text-[#f2ca50]">Premium Gold</h4>
            <div className="flex items-baseline gap-1 mt-4">
              <span className="text-[#d0c5af] font-serif">R$</span>
              <span className="text-4xl font-headline text-[#f2ca50]">1.200</span>
              <span className="text-[#d0c5af] font-label text-sm">/mês</span>
            </div>
          </div>
          <div className="p-8 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Assinantes Ativos</span>
              <span className="text-[#eae1db] font-bold">84</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Destaque na Busca</span>
              <span className="text-[#eae1db] font-bold">Máximo</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#d0c5af]">Comissão Portal</span>
              <span className="text-[#eae1db] font-bold">5%</span>
            </div>
          </div>
          <div className="mt-auto p-8 pt-0">
            <button className="w-full py-2 bg-gradient-to-r from-[#f2ca50] to-[#d4af37] text-[#554300] text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-90">
              Editar Detalhes
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <section className="bg-[#1f1b18] p-10 rounded-lg border border-[#4d4635]/20">
        <h3 className="text-xl font-headline mb-8 border-b border-[#4d4635]/10 pb-4 text-[#eae1db]">Atividade Recente de Cobrança</h3>
        <div className="space-y-4">
          {/* Item 1 */}
          <div className="flex items-center justify-between p-4 bg-[#231f1c] rounded-lg group hover:bg-[#393430] transition-colors">
            <div className="flex items-center gap-6">
              <div className="w-10 h-10 bg-[#393430] rounded flex items-center justify-center">
                <span className="material-symbols-outlined text-[#f2ca50]">history</span>
              </div>
              <div>
                <p className="font-bold text-sm text-[#eae1db]">Funerária São Pedro</p>
                <p className="text-xs text-[#d0c5af]">Assinatura Premium Gold Renovada</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-[#f2ca50]">R$ 1.200,00</p>
              <p className="text-[10px] text-[#d0c5af] uppercase tracking-tighter">Hoje, 14:20 • Stripe</p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="flex items-center justify-between p-4 bg-[#1f1b18] rounded-lg group hover:bg-[#393430] transition-colors">
            <div className="flex items-center gap-6">
              <div className="w-10 h-10 bg-[#393430] rounded flex items-center justify-center">
                <span className="material-symbols-outlined text-[#f2ca50]">history</span>
              </div>
              <div>
                <p className="font-bold text-sm text-[#eae1db]">Memorial da Serra</p>
                <p className="text-xs text-[#d0c5af]">Novo Plano Padrão Iniciado</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-[#f2ca50]">R$ 590,00</p>
              <p className="text-[10px] text-[#d0c5af] uppercase tracking-tighter">Hoje, 09:15 • Mercado Pago</p>
            </div>
          </div>
          {/* Item 3 */}
          <div className="flex items-center justify-between p-4 bg-[#231f1c] rounded-lg group hover:bg-[#393430] transition-colors">
            <div className="flex items-center gap-6">
              <div className="w-10 h-10 bg-[#393430] rounded flex items-center justify-center">
                <span className="material-symbols-outlined text-[#f2ca50]">history</span>
              </div>
              <div>
                <p className="font-bold text-sm text-[#eae1db]">Serviços Unipax</p>
                <p className="text-xs text-[#d0c5af]">Mensalidade Econômico Processada</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-[#f2ca50]">R$ 249,00</p>
              <p className="text-[10px] text-[#d0c5af] uppercase tracking-tighter">Ontem, 21:00 • Stripe</p>
            </div>
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <button className="text-[#d0c5af] font-label text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:text-[#f2ca50] transition-opacity">
            Ver Histórico Completo
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </section>
    </Layout>
  )
}

function UsuariosPage({ session }) {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*');
        
        if (error) {
          console.error('Erro ao carregar usuários:', error);
          return;
        }
        
        setUsuarios(data || []);
      } catch (err) {
        console.error('Erro ao processar dados:', err);
      } finally {
        setLoading(false);
      }
    }

    carregarUsuarios();
    
    // Auto-recarregar a cada 5 segundos
    const interval = setInterval(carregarUsuarios, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout session={session}>
      <header className="mb-16 flex justify-between items-end">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-headline italic text-[#f2ca50] mb-2">Usuários</h2>
          <p className="text-[#d0c5af] font-body text-lg leading-relaxed opacity-80">Administre os guardiões do santuário digital. Controle permissões e níveis de acesso com reverência e precisão.</p>
        </div>
        <button className="luxury-gradient text-[#554300] px-8 py-4 rounded-md font-label font-bold text-sm flex items-center gap-3 shadow-xl">
          <span className="material-symbols-outlined">person_add</span>CONVIDAR USUÁRIO
        </button>
      </header>
      
      <div className="grid grid-cols-12 gap-6 mb-12">
        <div className="col-span-4 bg-[#1f1b18] p-8 rounded-xl flex flex-col justify-between h-40">
          <span className="text-[#d0c5af] text-xs font-label opacity-60 uppercase tracking-widest">Total de Usuários</span>
          <div className="flex items-end justify-between">
            <span className="text-4xl font-headline text-[#f2ca50]">{usuarios.length}</span>
            <span className="text-xs text-[#4e4334] bg-[#c0b09d]/10 px-2 py-1 rounded">+2 este mês</span>
          </div>
        </div>
        <div className="col-span-4 bg-[#1f1b18] p-8 rounded-xl flex flex-col justify-between h-40">
          <span className="text-[#d0c5af] text-xs font-label opacity-60 uppercase tracking-widest">Acessos Hoje</span>
          <div className="flex items-end justify-between">
            <span className="text-4xl font-headline text-[#eae1db]">18</span>
            <span className="material-symbols-outlined text-[#99907c]">visibility</span>
          </div>
        </div>
        <div className="col-span-4 bg-[#1f1b18] p-8 rounded-xl flex flex-col justify-between h-40">
          <span className="text-[#d0c5af] text-xs font-label opacity-60 uppercase tracking-widest">Ações Pendentes</span>
          <div className="flex items-end justify-between">
            <span className="text-4xl font-headline text-[#eae1db]">03</span>
            <span className="text-xs text-[#ffb4ab]/80 font-bold uppercase tracking-tighter">Requer Atenção</span>
          </div>
        </div>
      </div>
      
      <div className="bg-[#1f1b18] rounded-xl overflow-hidden">
        <div className="px-8 py-6 border-b border-[#4d4635]/20 flex justify-between items-center bg-[#231f1c]">
          <div className="flex items-center gap-4 bg-[#393430] px-4 py-2 rounded-sm border border-[#4d4635]/20">
            <span className="material-symbols-outlined text-[#99907c]">search</span>
            <input className="bg-transparent border-none text-sm w-64 text-[#eae1db] placeholder:opacity-30" placeholder="Buscar por nome ou email..." type="text" />
          </div>
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] uppercase tracking-[0.2em] text-[#d0c5af]/60">
              <th className="px-8 py-6 font-medium">Usuário</th>
              <th className="px-8 py-6 font-medium">Cargo / Role</th>
              <th className="px-8 py-6 font-medium">Permissões</th>
              <th className="px-8 py-6 font-medium">Último Acesso</th>
              <th className="px-8 py-6 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#4d4635]/10">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-8 py-12 text-center text-[#d0c5af]">
                  Carregando usuários...
                </td>
              </tr>
            ) : usuarios.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-8 py-12 text-center text-[#d0c5af]">
                  Nenhum usuário encontrado.
                </td>
              </tr>
            ) : (
              usuarios.map((usuario) => (
                <tr key={usuario.id} className="group hover:bg-[#2e2926]/50 transition-colors">
                  <td className="px-8 py-6">
                    <div>
                      <div className="text-sm font-semibold text-[#eae1db]">{usuario.name || usuario.full_name || 'Nome não informado'}</div>
                      <div className="text-xs text-[#d0c5af] opacity-60">{usuario.email}</div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="bg-[#393430] text-xs rounded-sm px-3 py-1.5 text-[#f2ca50] font-bold uppercase tracking-wider">
                      {usuario.is_admin ? 'Admin' : 'User'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[10px] uppercase tracking-tighter opacity-60">Total Access</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs text-[#d0c5af]">Hoje</span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-[#99907c] hover:text-[#eae1db] transition-colors p-2">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  )
}

function LoginPage({ session }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    if (session) {
      navigate('/admin', { replace: true })
    }
  }, [session, navigate, location.pathname])

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      } else {
        const trimmedName = name.trim()

        if (!trimmedName) {
          throw new Error('Informe o nome para criar a conta.')
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name: trimmedName,
              full_name: trimmedName,
              is_admin: true,
              profile_type: 'admin'
            }
          }
        })
        if (error) throw error
        if (data.user) {
          const { error: profileError } = await supabase.from('profiles').upsert([{ id: data.user.id, name: trimmedName, full_name: trimmedName, email, is_admin: true, profile_type: 'admin' }], { onConflict: 'id' })
          if (profileError) throw profileError
        }
        setMessage({ type: 'success', text: 'Conta de administrador criada com sucesso!' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Ocorreu um erro. Tente novamente.' })
    } finally {
      setLoading(false)
    }
  }

  async function forgotPassword() {
    if (!email) return
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    setMessage({ type: error ? 'error' : 'success', text: error ? 'Erro ao enviar e-mail de redefinição.' : 'E-mail de redefinição enviado!' })
  }

  return (
    <div className="bg-[#161310] text-[#eae1db] font-body selection:bg-[#f2ca50]/30 min-h-screen flex flex-col md:flex-row overflow-hidden">
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 relative bg-login-hero"><div className="absolute inset-0 bg-[#1E1A17]/85 mix-blend-multiply"></div><div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1E1A17]/40 to-[#1E1A17]"></div><div className="relative z-10 p-24 flex flex-col justify-between h-full"><div><h1 className="text-[#f2ca50] text-3xl font-headline italic tracking-wider">VIRAR</h1></div><div className="max-w-md"><p className="text-[#eae1db]/80 font-headline italic text-4xl leading-relaxed">Um santuário digital para preservar legados e honrar memórias.</p></div><div className="flex gap-4"><div className="w-12 h-[1px] bg-[#f2ca50]/50 mt-3"></div></div></div></div>
      <div className="flex-1 flex items-center justify-center p-8 md:p-12 lg:p-24 bg-[#161310] relative"><div className="w-full max-w-[440px] z-10"><div className="md:hidden mb-12 text-center"><h1 className="text-[#f2ca50] text-4xl font-headline italic tracking-wider">VIRAR</h1></div><div className="bg-[#1f1b18] p-10 rounded-lg shadow-2xl space-y-8"><div className="space-y-6"><div className="flex items-center justify-between border-b border-[#4d4635]/20"><button onClick={() => setIsLogin(true)} className={`pb-4 px-2 transition-all text-sm uppercase tracking-widest ${isLogin ? 'text-[#f2ca50] border-b border-[#d4af37] font-semibold' : 'text-[#eae1db]/40 font-medium'}`}>Login</button><button onClick={() => setIsLogin(false)} className={`pb-4 px-2 transition-all text-sm uppercase tracking-widest ${!isLogin ? 'text-[#f2ca50] border-b border-[#d4af37] font-semibold' : 'text-[#eae1db]/40 font-medium'}`}>Criar Conta</button></div><h2 className="text-2xl font-headline text-[#eae1db]">{isLogin ? 'Bem-vindo de volta' : 'Criar sua conta'}</h2><p className="text-[#eae1db]/60 text-sm leading-relaxed">{isLogin ? 'Acesse o seu portal e continue preservando a história da sua família.' : 'Junte-se ao santuário digital e comece a preservar memórias.'}</p></div><form className="space-y-5" onSubmit={handleSubmit}>{!isLogin ? <div><label className="block text-[10px] uppercase tracking-widest text-[#eae1db]/40 mb-1 ml-1">Nome</label><input value={name} onChange={(e)=>setName(e.target.value)} className="w-full bg-[#393430] border-b border-[#4d4635]/20 rounded-sm px-4 py-3 text-[#eae1db] focus:outline-none focus:border-[#f2ca50] transition-colors placeholder:text-[#eae1db]/20" placeholder="Seu nome completo" type="text" /></div> : null}<div><label className="block text-[10px] uppercase tracking-widest text-[#eae1db]/40 mb-1 ml-1">E-mail</label><input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full bg-[#393430] border-b border-[#4d4635]/20 rounded-sm px-4 py-3 text-[#eae1db] focus:outline-none focus:border-[#f2ca50] transition-colors placeholder:text-[#eae1db]/20" placeholder="seu@email.com" type="email" /></div><div className="space-y-2"><label className="block text-[10px] uppercase tracking-widest text-[#eae1db]/40 mb-1 ml-1">Senha</label><div className="relative"><input value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full bg-[#393430] border-b border-[#4d4635]/20 rounded-sm px-4 py-3 pr-12 text-[#eae1db] focus:outline-none focus:border-[#f2ca50] transition-colors placeholder:text-[#eae1db]/20" placeholder="••••••••" type={showPassword ? 'text' : 'password'} /><button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-800 hover:text-[#f2ca50] transition-colors"><span className="material-symbols-outlined text-xl">{showPassword ? 'visibility' : 'visibility_off'}</span></button></div><div className="flex justify-end">{isLogin ? <button type="button" onClick={forgotPassword} className="text-[10px] uppercase tracking-widest text-[#f2ca50]/70 hover:text-[#f2ca50] transition-colors">Esqueceu sua senha?</button> : null}</div></div>{message ? <div className={`text-xs rounded-md px-3 py-3 ${message.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>{message.text}</div> : null}<button className="w-full bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] font-bold py-4 rounded-md shadow-lg shadow-[#f2ca50]/10 hover:brightness-110 active:scale-[0.98] transition-all uppercase tracking-widest text-xs mt-4" type="submit" disabled={loading}>{loading ? 'Processando...' : isLogin ? 'Entrar na Plataforma' : 'Criar Conta'}</button></form></div><div className="mt-12 flex flex-col items-center gap-4"><p className="text-[10px] uppercase tracking-widest text-[#eae1db]/30">2024 VIRAR</p><div className="flex gap-6"><a className="text-[10px] uppercase tracking-widest text-[#eae1db]/40 hover:text-[#f2ca50] transition-colors" href="#">Termos</a><a className="text-[10px] uppercase tracking-widest text-[#eae1db]/40 hover:text-[#f2ca50] transition-colors" href="#">Privacidade</a><a className="text-[10px] uppercase tracking-widest text-[#eae1db]/40 hover:text-[#f2ca50] transition-colors" href="#">Suporte</a></div></div></div></div>
    </div>
  )
}

function ParceriasPage({ session }) {
  const [partners, setPartners] = useState([])
  const [filteredPartners, setFilteredPartners] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingPartner, setEditingPartner] = useState(null)
  const [formData, setFormData] = useState({
    partner_code: '',
    partner_name: '',
    partner_email: '',
    commission_percentage: 0,
    is_active: true
  })
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [copiedCode, setCopiedCode] = useState(null)

  async function loadPartners() {
    try {
      const { data, error } = await supabase
        .from('partners')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      setPartners(data || [])
      setFilteredPartners(data || [])
    } catch (err) {
      console.error('Erro ao carregar parcerias:', err)
      alert('Erro ao carregar parcerias: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPartners()
  }, [])

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredPartners(partners)
    } else {
      const filtered = partners.filter(p =>
        p.partner_code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.partner_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.partner_email?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredPartners(filtered)
    }
  }, [searchTerm, partners])

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const validateCode = (code) => {
    if (!code || code.length < 4 || code.length > 20) {
      return 'Código deve ter entre 4 e 20 caracteres'
    }
    if (!/^[A-Z0-9]+$/.test(code)) {
      return 'Código deve conter apenas letras maiúsculas e números'
    }
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const codeUpper = formData.partner_code.toUpperCase().replace(/\s/g, '')
      
      const codeError = validateCode(codeUpper)
      if (codeError) {
        alert(codeError)
        setSubmitting(false)
        return
      }

      if (!formData.partner_name.trim()) {
        alert('Nome do parceiro é obrigatório')
        setSubmitting(false)
        return
      }

      if (formData.commission_percentage < 0 || formData.commission_percentage > 100) {
        alert('Comissão deve estar entre 0 e 100%')
        setSubmitting(false)
        return
      }

      const payload = {
        partner_code: codeUpper,
        partner_name: formData.partner_name.trim(),
        partner_email: formData.partner_email.trim() || null,
        commission_percentage: parseFloat(formData.commission_percentage),
        is_active: formData.is_active
      }

      if (editingPartner) {
        const { error } = await supabase
          .from('partners')
          .update(payload)
          .eq('id', editingPartner.id)
        
        if (error) throw error
        alert('Parceria atualizada com sucesso!')
      } else {
        const { error } = await supabase
          .from('partners')
          .insert([payload])
        
        if (error) {
          if (error.code === '23505') {
            alert('Este código de parceria já existe. Escolha outro código.')
          } else {
            throw error
          }
          setSubmitting(false)
          return
        }
        alert('Parceria criada com sucesso!')
      }

      setShowModal(false)
      setEditingPartner(null)
      setFormData({
        partner_code: '',
        partner_name: '',
        partner_email: '',
        commission_percentage: 0,
        is_active: true
      })
      await loadPartners()
    } catch (err) {
      console.error('Erro ao salvar parceria:', err)
      alert('Erro ao salvar parceria: ' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (partner) => {
    setEditingPartner(partner)
    setFormData({
      partner_code: partner.partner_code,
      partner_name: partner.partner_name,
      partner_email: partner.partner_email || '',
      commission_percentage: partner.commission_percentage,
      is_active: partner.is_active
    })
    setShowModal(true)
  }

  const handleToggleActive = async (partner) => {
    try {
      const { error } = await supabase
        .from('partners')
        .update({ is_active: !partner.is_active })
        .eq('id', partner.id)
      
      if (error) throw error
      await loadPartners()
    } catch (err) {
      alert('Erro ao alterar status: ' + err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta parceria? Esta ação não pode ser desfeita.')) {
      return
    }

    setDeletingId(id)
    try {
      const { error } = await supabase
        .from('partners')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      await loadPartners()
    } catch (err) {
      alert('Erro ao excluir parceria: ' + err.message)
    } finally {
      setDeletingId(null)
    }
  }

  const handleCopyLink = (code) => {
    const link = `${window.location.origin}/signup.html?parceiro=${code}`
    navigator.clipboard.writeText(link).then(() => {
      setCopiedCode(code)
      setTimeout(() => setCopiedCode(null), 2000)
    })
  }

  const stats = {
    total: partners.length,
    active: partners.filter(p => p.is_active).length,
    totalReferrals: partners.reduce((sum, p) => sum + (p.total_referrals || 0), 0)
  }

  return (
    <Layout session={session}>
      <div className="max-w-7xl">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-headline italic text-[#f2ca50] mb-2">Gerenciamento de Parcerias</h2>
            <p className="text-[#d0c5af] max-w-xl">Gerencie códigos de parceria, comissões e acompanhe indicações de clientes.</p>
          </div>
          <button
            onClick={() => {
              setEditingPartner(null)
              setFormData({
                partner_code: '',
                partner_name: '',
                partner_email: '',
                commission_percentage: 0,
                is_active: true
              })
              setShowModal(true)
            }}
            className="bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] px-6 py-3 rounded-md font-bold text-sm flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-all"
          >
            <span className="material-symbols-outlined text-lg">add</span>Criar Novo Código
          </button>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#1f1b18] p-6 rounded-lg border border-[#4d4635]/20">
            <p className="text-xs text-[#eae1db]/50 uppercase tracking-widest mb-2 font-bold">Total de Parceiros</p>
            <h3 className="text-3xl font-headline text-[#f2ca50]">{stats.total}</h3>
          </div>
          <div className="bg-[#1f1b18] p-6 rounded-lg border border-[#4d4635]/20">
            <p className="text-xs text-[#eae1db]/50 uppercase tracking-widest mb-2 font-bold">Ativos</p>
            <h3 className="text-3xl font-headline text-[#4ADE80]">{stats.active}</h3>
          </div>
          <div className="bg-[#1f1b18] p-6 rounded-lg border border-[#4d4635]/20">
            <p className="text-xs text-[#eae1db]/50 uppercase tracking-widest mb-2 font-bold">Total de Indicações</p>
            <h3 className="text-3xl font-headline text-[#f2ca50]">{stats.totalReferrals}</h3>
          </div>
        </section>

        <div className="bg-[#1f1b18] rounded-xl overflow-hidden border border-[#4d4635]/20 mb-6">
          <div className="p-6 flex justify-between items-center bg-[#2e2926]/40 border-b border-[#4d4635]/20">
            <div className="flex items-center gap-4 bg-[#393430] px-4 py-2 rounded-sm border border-[#4d4635]/20 min-w-[320px]">
              <span className="material-symbols-outlined text-[#d0c5af] text-sm">search</span>
              <input
                className="bg-transparent border-none text-sm text-[#eae1db] w-full p-0 placeholder:text-[#d0c5af]/50"
                placeholder="Buscar por código, nome ou email..."
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              onClick={() => setSearchTerm('')}
              className="px-4 py-2 text-xs text-[#e9c349] hover:bg-[#393430] transition-colors rounded-sm"
            >
              Limpar
            </button>
          </div>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[#eae1db]/40 text-[11px] uppercase tracking-[0.15em] border-b border-[#4d4635]/20">
                <th className="px-8 py-5 font-bold">Código</th>
                <th className="px-8 py-5 font-bold">Nome do Parceiro</th>
                <th className="px-8 py-5 font-bold">Email</th>
                <th className="px-8 py-5 font-bold text-center">Comissão</th>
                <th className="px-8 py-5 font-bold text-center">Indicações</th>
                <th className="px-8 py-5 font-bold text-center">Status</th>
                <th className="px-8 py-5 font-bold text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4d4635]/10">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-8 py-12 text-center text-[#d0c5af]">
                    Carregando parcerias...
                  </td>
                </tr>
              ) : filteredPartners.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-8 py-12 text-center text-[#d0c5af]">
                    {searchTerm ? 'Nenhuma parceria encontrada.' : 'Nenhuma parceria cadastrada. Crie a primeira!'}
                  </td>
                </tr>
              ) : (
                filteredPartners.map((partner) => (
                  <tr key={partner.id} className="hover:bg-[#2e2926]/30 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#f2ca50] bg-[#f2ca50]/10 px-3 py-1 rounded border border-[#f2ca50]/20">
                          {partner.partner_code}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="font-medium text-[#eae1db]">{partner.partner_name}</p>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm text-[#d0c5af]">{partner.partner_email || '—'}</p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="text-sm font-semibold text-[#eae1db]">{partner.commission_percentage}%</span>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="text-sm font-bold text-[#f2ca50]">{partner.total_referrals || 0}</span>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <button
                        onClick={() => handleToggleActive(partner)}
                        className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                          partner.is_active
                            ? 'text-[#4ADE80] bg-[#4ADE80]/5 border-[#4ADE80]/20'
                            : 'text-[#d0c5af] bg-[#d0c5af]/5 border-[#d0c5af]/20'
                        }`}
                      >
                        <span className={`w-1 h-1 rounded-full ${partner.is_active ? 'bg-[#4ADE80]' : 'bg-[#d0c5af]'}`}></span>
                        {partner.is_active ? 'Ativo' : 'Inativo'}
                      </button>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleCopyLink(partner.partner_code)}
                          className="p-2 text-[#d0c5af] hover:text-[#f2ca50] transition-colors relative"
                          title="Copiar link de cadastro"
                        >
                          <span className="material-symbols-outlined text-xl">
                            {copiedCode === partner.partner_code ? 'check' : 'link'}
                          </span>
                        </button>
                        <button
                          onClick={() => handleEdit(partner)}
                          className="p-2 text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
                          title="Editar"
                        >
                          <span className="material-symbols-outlined text-xl">edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(partner.id)}
                          disabled={deletingId === partner.id}
                          className="p-2 text-[#d0c5af] hover:text-[#ffb4ab] transition-colors disabled:opacity-40"
                          title="Excluir"
                        >
                          <span className="material-symbols-outlined text-xl">
                            {deletingId === partner.id ? 'hourglass_empty' : 'delete'}
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1f1b18] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[#4d4635]/20">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-headline text-[#f2ca50]">
                  {editingPartner ? 'Editar Parceria' : 'Criar Novo Código de Parceria'}
                </h3>
                <button
                  onClick={() => {
                    setShowModal(false)
                    setEditingPartner(null)
                  }}
                  className="text-[#d0c5af] hover:text-[#eae1db]"
                >
                  <span className="material-symbols-outlined text-2xl">close</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">
                    Código do Parceiro * <span className="text-xs text-[#d0c5af]/60">(4-20 caracteres, A-Z e 0-9)</span>
                  </label>
                  <input
                    type="text"
                    name="partner_code"
                    value={formData.partner_code}
                    onChange={handleInputChange}
                    required
                    maxLength={20}
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] font-mono uppercase focus:outline-none focus:border-[#f2ca50]"
                    placeholder="JOAO15"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">Nome do Parceiro *</label>
                  <input
                    type="text"
                    name="partner_name"
                    value={formData.partner_name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                    placeholder="João Silva"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">Email do Parceiro</label>
                  <input
                    type="email"
                    name="partner_email"
                    value={formData.partner_email}
                    onChange={handleInputChange}
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                    placeholder="joao@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#d0c5af] mb-2">Comissão (%)</label>
                  <input
                    type="number"
                    name="commission_percentage"
                    value={formData.commission_percentage}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                    step="0.01"
                    className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-2 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="is_active"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleInputChange}
                  className="w-4 h-4 bg-[#393430] border-[#4d4635]/20 rounded text-[#f2ca50] focus:ring-[#f2ca50]"
                />
                <label htmlFor="is_active" className="text-sm font-medium text-[#d0c5af]">
                  Código ativo (permitir uso no cadastro)
                </label>
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t border-[#4d4635]/20">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingPartner(null)
                  }}
                  className="px-6 py-2 border border-[#4d4635]/20 text-[#d0c5af] rounded-sm hover:bg-[#393430] transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] rounded-sm font-semibold hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {submitting ? 'Salvando...' : editingPartner ? 'Atualizar' : 'Criar Parceria'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}

function CategoriasPage({ session }) {
  const [categorias, setCategorias] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [novaCategoria, setNovaCategoria] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  async function carregarCategorias() {
    const { data, error } = await supabase
      .from('categorias')
      .select('*')
      .order('id')
    if (!error) setCategorias(data || [])
    setLoading(false)
  }

  useEffect(() => { carregarCategorias() }, [])

  async function handleAdicionar(e) {
    e.preventDefault()
    if (!novaCategoria.trim()) return
    setSubmitting(true)
    try {
      const { error } = await supabase
        .from('categorias')
        .insert([{ nome: novaCategoria.trim() }])
      if (error) throw error
      setNovaCategoria('')
      setShowModal(false)
      await carregarCategorias()
    } catch (err) {
      alert('Erro ao adicionar categoria: ' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleExcluir(id) {
    if (!window.confirm('Tem certeza que deseja excluir esta categoria?')) return
    setDeletingId(id)
    try {
      const { error } = await supabase.from('categorias').delete().eq('id', id)
      if (error) throw error
      await carregarCategorias()
    } catch (err) {
      alert('Erro ao excluir categoria: ' + err.message)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <Layout session={session}>
      <div className="max-w-4xl">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-headline italic text-[#f2ca50] mb-2">Categorias</h2>
            <p className="text-[#d0c5af] font-body max-w-lg">Gerencie as categorias de serviços disponíveis para funerárias parceiras.</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] px-6 py-3 rounded-md font-label font-bold text-sm flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-all"
          >
            <span className="material-symbols-outlined text-lg">add</span>Nova Categoria
          </button>
        </div>

        <div className="bg-[#1f1b18] rounded-xl overflow-hidden border border-[#4d4635]/20">
          <div className="px-8 py-4 border-b border-[#4d4635]/20 bg-[#2e2926]">
            <div className="grid grid-cols-12 text-[10px] font-bold text-[#d0c5af] uppercase tracking-widest">
              <span className="col-span-1">#</span>
              <span className="col-span-9">Nome</span>
              <span className="col-span-2 text-right">Ações</span>
            </div>
          </div>

          {loading ? (
            <div className="px-8 py-16 text-center text-[#d0c5af]">
              <span className="material-symbols-outlined text-4xl mb-4 block animate-spin">autorenew</span>
              Carregando categorias...
            </div>
          ) : categorias.length === 0 ? (
            <div className="px-8 py-16 text-center text-[#d0c5af]">
              <span className="material-symbols-outlined text-5xl mb-4 block opacity-30">category</span>
              Nenhuma categoria cadastrada. Adicione a primeira!
            </div>
          ) : (
            <div className="divide-y divide-[#4d4635]/20">
              {categorias.map((cat) => (
                <div key={cat.id} className="grid grid-cols-12 items-center px-8 py-4 hover:bg-[#2e2926]/40 transition-colors group">
                  <span className="col-span-1 text-xs font-bold text-[#f2ca50] bg-[#f2ca50]/10 w-7 h-7 rounded-full flex items-center justify-center">{cat.id}</span>
                  <span className="col-span-9 text-sm font-medium text-[#eae1db]">{cat.nome}</span>
                  <div className="col-span-2 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleExcluir(cat.id)}
                      disabled={deletingId === cat.id}
                      className="p-2 text-[#99907c] hover:text-[#ffb4ab] transition-colors disabled:opacity-40"
                      title="Excluir"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {deletingId === cat.id ? 'hourglass_empty' : 'delete'}
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="px-8 py-4 border-t border-[#4d4635]/20 text-xs text-[#d0c5af]/60 text-right">
            {categorias.length} {categorias.length === 1 ? 'categoria' : 'categorias'} cadastrada{categorias.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Modal Nova Categoria */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div className="bg-[#1f1b18] rounded-xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-[#4d4635]/20 flex justify-between items-center">
              <h3 className="text-xl font-headline text-[#f2ca50]">Nova Categoria</h3>
              <button onClick={() => setShowModal(false)} className="text-[#d0c5af] hover:text-[#eae1db]">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleAdicionar} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#d0c5af] mb-2">Nome da Categoria *</label>
                <input
                  type="text"
                  value={novaCategoria}
                  onChange={e => setNovaCategoria(e.target.value)}
                  required
                  autoFocus
                  className="w-full bg-[#393430] border border-[#4d4635]/20 rounded-sm px-4 py-3 text-[#eae1db] focus:outline-none focus:border-[#f2ca50]"
                  placeholder="Ex: Serviços Funerários"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 border border-[#4d4635]/20 text-[#d0c5af] rounded-sm hover:bg-[#393430] transition-colors text-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-gradient-to-br from-[#f2ca50] to-[#d4af37] text-[#554300] rounded-sm font-semibold text-sm hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {submitting ? 'Salvando...' : 'Adicionar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  )
}

function RequireAuth({ session, children }) {
  if (!session) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const [session, setSession] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null)
      setReady(true)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  const defaultRoute = useMemo(() => (session ? '/admin' : '/login'), [session])

  if (!ready) {
    return <div className="min-h-screen bg-[#161310] flex items-center justify-center text-[#eae1db]">Carregando...</div>
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to={defaultRoute} replace />} />
      <Route path="/login" element={<LoginPage session={session} />} />
      <Route path="/admin" element={<RequireAuth session={session}><DashboardPage session={session} /></RequireAuth>} />
      <Route path="/funerarias" element={<RequireAuth session={session}><FunerariasPage session={session} /></RequireAuth>} />
      <Route path="/servicos" element={<RequireAuth session={session}><ServicosPage session={session} /></RequireAuth>} />
      <Route path="/regioes" element={<RequireAuth session={session}><RegioesPage session={session} /></RequireAuth>} />
      <Route path="/categorias" element={<RequireAuth session={session}><CategoriasPage session={session} /></RequireAuth>} />
      <Route path="/planos" element={<RequireAuth session={session}><PlanosPage session={session} /></RequireAuth>} />
      <Route path="/parcerias" element={<RequireAuth session={session}><ParceriasPage session={session} /></RequireAuth>} />
      <Route path="/usuarios" element={<RequireAuth session={session}><UsuariosPage session={session} /></RequireAuth>} />
      <Route path="*" element={<Navigate to={defaultRoute} replace />} />
    </Routes>
  )
}
