import React, { useState } from 'react';
import { Video } from '../types';
import { 
  LayoutDashboard, 
  PlaySquare, 
  Users, 
  Bell, 
  X, 
  Trash2, 
  Plus, 
  Save, 
  Search,
  LogOut,
  Link as LinkIcon,
  Image as ImageIcon
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  videos: Video[];
  setVideos: React.Dispatch<React.SetStateAction<Video[]>>;
}

type Tab = 'dashboard' | 'videos' | 'users' | 'notifications';

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose, videos, setVideos }) => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [newVideo, setNewVideo] = useState<Partial<Video>>({
    title: '',
    channelName: '',
    duration: '05:00',
    description: '',
    color: '#3B82F6',
    videoUrl: '',
    thumbnailUrl: ''
  });

  if (!isOpen) return null;

  // Handlers for Video Management
  const handleDeleteVideo = (id: string) => {
    // Usar window.confirm para garantir que o usuário quer deletar
    const confirmed = window.confirm('Tem certeza que deseja remover este vídeo permanentemente da lista?');
    if (confirmed) {
      setVideos(prevVideos => {
        const updated = prevVideos.filter(v => v.id !== id);
        return updated;
      });
    }
  };

  const handleAddVideo = () => {
    if (!newVideo.title || !newVideo.channelName) {
      alert('Preencha pelo menos o título e o canal.');
      return;
    }

    const videoToAdd: Video = {
      id: Date.now().toString(),
      title: newVideo.title || 'Sem título',
      channelName: newVideo.channelName || 'Canal Desconhecido',
      thumbnailUrl: newVideo.thumbnailUrl || `https://picsum.photos/seed/${Date.now()}/600/400`,
      duration: newVideo.duration || '00:00',
      description: newVideo.description || '',
      color: newVideo.color || '#3B82F6',
      views: '0',
      videoUrl: newVideo.videoUrl || ''
    };

    setVideos(prev => [videoToAdd, ...prev]);
    
    // Reset form
    setNewVideo({ 
      title: '', 
      channelName: '', 
      duration: '05:00', 
      description: '', 
      color: '#3B82F6',
      videoUrl: '',
      thumbnailUrl: ''
    });
    
    alert('Vídeo adicionado com sucesso!');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg border border-blue-500">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Total Vídeos</h3>
                <PlaySquare />
              </div>
              <p className="text-4xl font-black">{videos.length}</p>
            </div>
            <div className="bg-green-600 text-white p-6 rounded-2xl shadow-lg border border-green-500">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Usuários Ativos</h3>
                <Users />
              </div>
              <p className="text-4xl font-black">1,245</p>
            </div>
            <div className="bg-purple-600 text-white p-6 rounded-2xl shadow-lg border border-purple-500">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Notificações</h3>
                <Bell />
              </div>
              <p className="text-4xl font-black">8</p>
            </div>
            
            <div className="col-span-1 md:col-span-3 bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-700 mt-4">
              <h3 className="text-lg font-bold text-white mb-4">Atividade Recente</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Novo usuário "Mariazinha" registrado há 5 min.
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Vídeo "{videos[0]?.title || 'Novo Vídeo'}" gerenciado recentemente.
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  Sistema operando em modo seguro.
                </div>
              </div>
            </div>
          </div>
        );

      case 'videos':
        return (
          <div className="space-y-6">
            {/* Add Video Form - Dark Mode Enforced */}
            <div className="bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Plus size={20} className="text-green-400" /> Adicionar Novo Desenho
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Título do Vídeo" 
                  value={newVideo.title}
                  onChange={e => setNewVideo({...newVideo, title: e.target.value})}
                  className="p-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 outline-none"
                />
                <input 
                  type="text" 
                  placeholder="Nome do Canal" 
                  value={newVideo.channelName}
                  onChange={e => setNewVideo({...newVideo, channelName: e.target.value})}
                  className="p-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 outline-none"
                />
                
                {/* Campos de Link e Capa */}
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input 
                    type="text" 
                    placeholder="URL do Vídeo (MP4, YouTube, Link direto)" 
                    value={newVideo.videoUrl}
                    onChange={e => setNewVideo({...newVideo, videoUrl: e.target.value})}
                    className="w-full pl-10 pr-3 py-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="relative">
                  <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input 
                    type="text" 
                    placeholder="URL da Imagem de Capa (Opcional)" 
                    value={newVideo.thumbnailUrl}
                    onChange={e => setNewVideo({...newVideo, thumbnailUrl: e.target.value})}
                    className="w-full pl-10 pr-3 py-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 outline-none"
                  />
                </div>

                <input 
                  type="text" 
                  placeholder="Duração (ex: 05:00)" 
                  value={newVideo.duration}
                  onChange={e => setNewVideo({...newVideo, duration: e.target.value})}
                  className="p-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 outline-none"
                />
                <div className="flex items-center gap-2">
                  <label className="text-sm font-bold text-gray-300">Cor do Card:</label>
                  <input 
                    type="color" 
                    value={newVideo.color}
                    onChange={e => setNewVideo({...newVideo, color: e.target.value})}
                    className="h-12 flex-1 cursor-pointer rounded-xl border-none bg-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                   <textarea 
                      placeholder="Descrição do vídeo..." 
                      value={newVideo.description}
                      onChange={e => setNewVideo({...newVideo, description: e.target.value})}
                      className="w-full p-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 outline-none"
                      rows={2}
                   />
                </div>
              </div>
              <button 
                onClick={handleAddVideo}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-black/30"
              >
                <Save size={18} /> Salvar Vídeo
              </button>
            </div>

            {/* Video List */}
            <div className="bg-slate-800 rounded-2xl shadow-sm border border-slate-700 overflow-hidden">
               <div className="p-4 border-b border-slate-700 flex justify-between items-center">
                 <h3 className="font-bold text-white">Catálogo Atual</h3>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                    <input 
                      type="text" 
                      placeholder="Buscar..." 
                      className="pl-9 pr-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" 
                    />
                 </div>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm text-gray-300">
                   <thead className="bg-slate-900/50 text-xs uppercase font-bold text-gray-400">
                     <tr>
                       <th className="px-6 py-3">Capa</th>
                       <th className="px-6 py-3">Título</th>
                       <th className="px-6 py-3">Link</th>
                       <th className="px-6 py-3">Views</th>
                       <th className="px-6 py-3 text-right">Ações</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-700">
                     {videos.map(video => (
                       <tr key={video.id} className="hover:bg-slate-700/50 transition-colors">
                         <td className="px-6 py-3">
                           <img src={video.thumbnailUrl} alt="" className="w-12 h-8 object-cover rounded bg-slate-900" />
                         </td>
                         <td className="px-6 py-3 font-medium text-white">{video.title}</td>
                         <td className="px-6 py-3 max-w-xs truncate">
                           {video.videoUrl ? (
                             <span className="text-blue-400 flex items-center gap-1"><LinkIcon size={12}/> Linkado</span>
                           ) : (
                             <span className="text-gray-500">Simulado</span>
                           )}
                         </td>
                         <td className="px-6 py-3">{video.views}</td>
                         <td className="px-6 py-3 text-right">
                           <button 
                             onClick={(e) => {
                               e.stopPropagation();
                               handleDeleteVideo(video.id);
                             }}
                             className="text-red-400 hover:text-red-300 p-2 hover:bg-red-900/20 rounded-lg transition-colors"
                             title="Excluir vídeo"
                           >
                             <Trash2 size={18} />
                           </button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="bg-slate-800 rounded-2xl shadow-sm border border-slate-700 p-6">
            <h3 className="text-xl font-bold text-white mb-6">Gerenciamento de Usuários</h3>
            <table className="w-full text-left text-sm text-gray-300">
               <thead>
                 <tr className="border-b border-slate-700">
                   <th className="pb-3">Nome</th>
                   <th className="pb-3">Email</th>
                   <th className="pb-3">Status</th>
                   <th className="pb-3 text-right">Ação</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-700">
                 {[1,2,3,4].map(i => (
                   <tr key={i} className="group">
                     <td className="py-4">Usuário Teste {i}</td>
                     <td className="py-4">pai{i}@exemplo.com</td>
                     <td className="py-4"><span className="bg-green-900 text-green-300 px-2 py-1 rounded text-xs font-bold">Ativo</span></td>
                     <td className="py-4 text-right">
                       <button className="text-blue-400 hover:underline">Editar</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
          </div>
        );

      case 'notifications':
        return (
          <div className="bg-slate-800 rounded-2xl shadow-sm border border-slate-700 p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Bell className="text-yellow-500" /> Enviar Notificação Push
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Título da Notificação</label>
                <input 
                  type="text" 
                  className="w-full p-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" 
                  placeholder="Ex: Novos desenhos disponíveis!" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Mensagem</label>
                <textarea 
                  rows={4} 
                  className="w-full p-3 bg-slate-900 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" 
                  placeholder="Escreva sua mensagem aqui..."
                ></textarea>
              </div>
              <div className="flex justify-end pt-4">
                 <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors" onClick={() => alert('Notificação enviada (Simulação)')}>
                   Enviar Agora
                 </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col md:flex-row animate-in fade-in duration-300 text-slate-200">
      
      {/* Sidebar - Dark Mode Forced */}
      <div className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-black text-white">Admin<span className="text-blue-500">Panel</span></h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'dashboard' ? 'bg-slate-800 text-blue-400 border border-slate-700' : 'text-gray-400 hover:bg-slate-800'}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('videos')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'videos' ? 'bg-slate-800 text-blue-400 border border-slate-700' : 'text-gray-400 hover:bg-slate-800'}`}
          >
            <PlaySquare size={20} /> Desenhos
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'users' ? 'bg-slate-800 text-blue-400 border border-slate-700' : 'text-gray-400 hover:bg-slate-800'}`}
          >
            <Users size={20} /> Usuários
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'notifications' ? 'bg-slate-800 text-blue-400 border border-slate-700' : 'text-gray-400 hover:bg-slate-800'}`}
          >
            <Bell size={20} /> Notificações
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button onClick={onClose} className="w-full flex items-center justify-center gap-2 text-red-400 font-bold py-2 hover:bg-red-900/20 rounded-xl transition-colors">
            <LogOut size={20} /> Sair do Painel
          </button>
        </div>
      </div>

      {/* Main Content - Dark Mode Forced */}
      <div className="flex-1 flex flex-col overflow-hidden h-full bg-slate-950">
        {/* Header Mobile */}
        <div className="md:hidden p-4 bg-slate-900 shadow-sm flex justify-between items-center border-b border-slate-800">
          <span className="font-bold text-white">Menu</span>
          <button onClick={onClose} className="text-white"><X /></button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
           <header className="mb-8">
             <h2 className="text-3xl font-bold text-white capitalize">{activeTab}</h2>
             <p className="text-gray-400">Gerencie as configurações do sistema KidsTube.</p>
           </header>
           
           <div className="animate-in slide-in-from-bottom-4 duration-500">
             {renderContent()}
           </div>
        </div>
      </div>

    </div>
  );
};

export default AdminPanel;