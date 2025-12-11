import React, { useState, useEffect, useCallback } from 'react';
import { Video, CategoryType } from './types';
import { INITIAL_VIDEOS, CATEGORIES } from './constants';
import { generateVideos } from './services/geminiService';
import NavBar from './components/NavBar';
import VideoGrid from './components/VideoGrid';
import PlayerOverlay from './components/PlayerOverlay';
import ParentalGate from './components/ParentalGate';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  // Inicialização com LocalStorage para persistir alterações (Excluir/Adicionar)
  // Apenas carrega a lista PRINCIPAL aqui.
  const [videos, setVideos] = useState<Video[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kidsTubeVideos');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Erro ao ler videos salvos", e);
        }
      }
    }
    return INITIAL_VIDEOS;
  });

  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryType>(CategoryType.RECOMMENDED);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isParentalGateOpen, setIsParentalGateOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  // Salvar vídeos no LocalStorage PRINCIPAL apenas se estivermos na categoria RECOMENDADOS.
  // Isso evita que vídeos gerados por IA (Música, Jogos, etc) sobrescrevam a lista curada pelos pais.
  useEffect(() => {
    if (activeCategory === CategoryType.RECOMMENDED) {
      localStorage.setItem('kidsTubeVideos', JSON.stringify(videos));
    }
  }, [videos, activeCategory]);

  // Apply Theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Function to load videos using Gemini with Caching
  const loadVideos = useCallback(async (category: CategoryType, searchTerm?: string) => {
    setLoading(true);
    
    // CASO 1: Voltar para RECOMENDADOS (Lista Principal/Admin)
    // Aqui sempre carregamos do storage 'kidsTubeVideos' para garantir que temos a lista curada atualizada
    if (category === CategoryType.RECOMMENDED && !searchTerm) {
       const saved = localStorage.getItem('kidsTubeVideos');
       if (saved) {
         setVideos(JSON.parse(saved));
       } else {
         setVideos(INITIAL_VIDEOS);
       }
       setLoading(false);
       return;
    }

    // CASO 2: Categorias Geradas por IA ou Busca (Com Cache)
    const cacheKey = `kt_cache_${category}_${searchTerm || 'default'}`;
    const cachedData = localStorage.getItem(cacheKey);

    if (cachedData) {
      // Se tiver no cache, usa o cache e não gasta créditos da API
      console.log(`Carregando do cache: ${cacheKey}`);
      setVideos(JSON.parse(cachedData));
      setLoading(false);
      return;
    }

    // Se não tiver cache, chama a API
    try {
       const apiVideos = await generateVideos(searchTerm || '', category);
       if (apiVideos && apiVideos.length > 0) {
         setVideos(apiVideos);
         // Salva no cache para a próxima vez
         localStorage.setItem(cacheKey, JSON.stringify(apiVideos));
       }
    } catch (error) {
       console.error("Erro ao carregar vídeos:", error);
    } finally {
       setLoading(false);
    }
  }, []);

  const handleCategorySelect = (category: CategoryType) => {
    setActiveCategory(category);
    loadVideos(category);
  };

  const handleSearch = (term: string) => {
    setActiveCategory(CategoryType.EXPLORE);
    loadVideos(CategoryType.EXPLORE, term);
  };

  const handleParentalSuccess = () => {
    // Legacy support
  };

  const handleAdminLogin = () => {
    setIsAdminPanelOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] dark:bg-slate-950 font-sans selection:bg-yellow-200 transition-colors duration-300">
      <NavBar 
        activeCategory={activeCategory}
        onCategorySelect={handleCategorySelect}
        onSearch={handleSearch}
        onParentalClick={() => setIsParentalGateOpen(true)}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      <main className="max-w-screen-2xl mx-auto">
        {/* Banner for categories (optional visual flair) */}
        {activeCategory !== CategoryType.RECOMMENDED && !selectedVideo && (
           <div className={`mx-4 mt-4 p-8 rounded-3xl text-white mb-4 flex items-center shadow-lg transition-colors duration-500 ${CATEGORIES.find(c => c.id === activeCategory)?.color || 'bg-blue-500'}`}>
              <div>
                <h1 className="text-4xl font-black mb-2">{CATEGORIES.find(c => c.id === activeCategory)?.label}</h1>
                <p className="font-medium opacity-90">Os melhores vídeos selecionados para você!</p>
              </div>
           </div>
        )}

        <VideoGrid 
          videos={videos} 
          onVideoClick={setSelectedVideo}
          loading={loading}
        />
      </main>

      {/* Video Player Modal */}
      {selectedVideo && (
        <PlayerOverlay 
          video={selectedVideo} 
          onClose={() => setSelectedVideo(null)} 
        />
      )}

      {/* Parental Gate Modal */}
      <ParentalGate 
        isOpen={isParentalGateOpen}
        onClose={() => setIsParentalGateOpen(false)}
        onSuccess={handleParentalSuccess}
        onAdminLogin={handleAdminLogin}
      />

      {/* Admin Panel Overlay */}
      {/* Nota: O AdminPanel recebe 'setVideos', mas as alterações só persistirão
          na lista principal se o usuário estiver na categoria 'RECOMMENDED' quando abrir o painel,
          ou se voltarem para Recommended depois.
      */}
      <AdminPanel 
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        videos={videos}
        setVideos={setVideos}
      />

      {/* Floating Action Button (Refresh Home) */}
      <div className="fixed bottom-6 right-6 z-30">
        <button 
           className="w-16 h-16 bg-yellow-400 rounded-full shadow-[0_8px_0_rgb(202,138,4)] active:shadow-none active:translate-y-2 transition-all flex items-center justify-center text-yellow-900 animate-bounce"
           style={{ animationDuration: '3s' }}
           onClick={() => {
              setActiveCategory(CategoryType.RECOMMENDED);
              // Força o recarregamento da lista principal
              const saved = localStorage.getItem('kidsTubeVideos');
              if (saved) setVideos(JSON.parse(saved));
              else setVideos(INITIAL_VIDEOS);
           }}
        >
          <span className="text-3xl">🏠</span>
        </button>
      </div>

    </div>
  );
};

export default App;