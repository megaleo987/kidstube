import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';

interface ParentalGateProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void; // Mantido para compatibilidade, mas não usado neste modo estrito
  onAdminLogin: () => void;
}

const ParentalGate: React.FC<ParentalGateProps> = ({ isOpen, onClose, onAdminLogin }) => {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(false);

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setAnswer('');
      setError(false);
    }
  }, [isOpen]);

  const handleInput = (val: string) => {
    if (answer.length < 8) {
      setAnswer(prev => prev + val);
      setError(false);
    }
  };

  const handleDelete = () => {
    setAnswer(prev => prev.slice(0, -1));
    setError(false);
  };

  const handleSubmit = () => {
    // Admin Mode Check Only
    if (answer === '19941994') {
      onAdminLogin();
      onClose();
    } else {
      triggerError();
    }
  };

  const triggerError = () => {
    setError(true);
    setAnswer('');
    setTimeout(() => setError(false), 500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 max-w-md w-full text-center relative overflow-hidden shadow-2xl transition-colors duration-300">
        <div className="absolute top-0 left-0 w-full h-4 bg-red-500"></div>
        
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center transition-colors bg-slate-800 text-yellow-400">
            <Lock size={32} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Acesso Administrativo
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Insira a senha para acessar o painel.
        </p>

        <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-6 mb-6 border border-transparent dark:border-slate-700">
           <div className="mb-4 h-10 flex items-center justify-center">
             <input 
               type="password" 
               value={answer}
               disabled
               className="bg-transparent text-center text-3xl font-black text-blue-900 dark:text-blue-200 tracking-widest w-full outline-none"
               placeholder="••••••••"
             />
           </div>
           
           {/* Custom Numeric Keypad */}
           <div className="grid grid-cols-3 gap-3">
             {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
               <button
                 key={num}
                 onClick={() => handleInput(num.toString())}
                 className="p-4 rounded-xl text-xl font-bold transition-all bg-white dark:bg-slate-700 border-2 border-gray-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-600 text-gray-700 dark:text-white active:scale-95"
               >
                 {num}
               </button>
             ))}
             {/* Botão vazio ou limpar */}
             <button 
                onClick={() => setAnswer('')}
                className="p-4 rounded-xl text-lg font-bold text-red-400 hover:bg-red-50 dark:hover:bg-slate-600 transition-colors"
             >
               C
             </button>
             
             <button
               onClick={() => handleInput('0')}
               className="p-4 rounded-xl text-xl font-bold transition-all bg-white dark:bg-slate-700 border-2 border-gray-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-600 text-gray-700 dark:text-white active:scale-95"
             >
               0
             </button>

             <button 
                onClick={handleDelete}
                className="p-4 rounded-xl text-lg font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors"
             >
               ⌫
             </button>
           </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={onClose}
            className="flex-1 py-3 rounded-full font-bold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            Cancelar
          </button>
          <button 
            onClick={handleSubmit}
            className="flex-1 py-3 rounded-full font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200 dark:shadow-none transition-transform active:scale-95"
          >
            Entrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentalGate;