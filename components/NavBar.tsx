import React, { useState } from 'react';
import { Search, Lock, X, Moon, Sun } from 'lucide-react';
import { CATEGORIES, getIcon } from '../constants';
import { CategoryType } from '../types';

interface NavBarProps {
  activeCategory: CategoryType;
  onCategorySelect: (cat: CategoryType) => void;
  onSearch: (term: string) => void;
  onParentalClick: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const NavBar: React.FC<NavBarProps> = ({ activeCategory, onCategorySelect, onSearch, onParentalClick, isDarkMode, toggleTheme }) => {
  const [isSearching, setIsSearching] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
      setIsSearching(false);
      setSearchTerm('');
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-[#f0f8ff] dark:bg-slate-950 pt-2 pb-4 px-4 shadow-sm transition-colors duration-300">
      <div className="flex justify-between items-center mb-4">
        {/* Logo Area */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onCategorySelect(CategoryType.RECOMMENDED)}>
          <div className="w-12 h-8 bg-red-600 rounded-xl flex items-center justify-center relative overflow-hidden">
             <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
          </div>
          <span className="text-2xl font-black tracking-tight text-gray-800 dark:text-gray-100">Kids<span className="text-red-600">Tube</span></span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-md hover:scale-105 transition-all text-gray-700 dark:text-yellow-400"
            aria-label="Alternar tema"
          >
            {isDarkMode ? <Sun size={24} strokeWidth={2.5} /> : <Moon size={22} strokeWidth={2.5} />}
          </button>

          <button 
            onClick={() => setIsSearching(true)}
            className="w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-md hover:scale-105 transition-transform text-gray-700 dark:text-white"
          >
            <Search size={24} strokeWidth={3} />
          </button>
          
          <button 
            onClick={onParentalClick}
            className="w-10 h-10 bg-gray-200 dark:bg-slate-800 rounded-full flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-slate-700 transition-colors"
          >
            <Lock size={18} />
          </button>
          
          <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-500 rounded-full border-4 border-white dark:border-slate-800 shadow-md overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" />
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategorySelect(cat.id)}
            className={`
              flex-shrink-0 px-6 py-3 rounded-2xl flex items-center gap-2 font-bold text-lg transition-all duration-300 shadow-sm border border-transparent
              ${activeCategory === cat.id 
                ? `${cat.color} text-white scale-105 shadow-md` 
                : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 dark:border-slate-700'}
            `}
          >
            {getIcon(cat.icon, 20, activeCategory === cat.id ? 'text-white' : 'text-gray-400 dark:text-gray-500')}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search Overlay */}
      {isSearching && (
        <div className="absolute inset-0 bg-[#f0f8ff] dark:bg-slate-950 z-50 p-4 flex items-center gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <button onClick={() => setIsSearching(false)} className="p-2 bg-gray-200 dark:bg-slate-800 rounded-full text-gray-600 dark:text-white">
            <X size={24} />
          </button>
          <form onSubmit={handleSearchSubmit} className="flex-1">
            <input
              autoFocus
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Pesquisar vídeos..."
              className="w-full bg-white dark:bg-slate-800 border-2 border-blue-300 dark:border-slate-600 rounded-full py-3 px-6 text-xl font-bold text-gray-700 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 shadow-inner"
            />
          </form>
        </div>
      )}
    </div>
  );
};

export default NavBar;