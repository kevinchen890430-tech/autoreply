import React from 'react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  isConnected: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, isConnected }) => {
  const navItems: { id: ViewState; label: string; icon: string }[] = [
    { id: 'dashboard', label: '儀表板', icon: '📊' },
    { id: 'automation', label: '自動化規則', icon: '⚡' },
    { id: 'simulation', label: '實時預覽', icon: '📱' },
    { id: 'settings', label: '設定', icon: '⚙️' },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0 shadow-xl z-10 hidden md:flex">
      <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-gradient-to-tr from-purple-500 to-orange-500 rounded-lg flex items-center justify-center font-bold text-lg">
          IF
        </div>
        <span className="text-xl font-bold tracking-tight">InstaFlow</span>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            disabled={!isConnected && item.id !== 'settings' && item.id !== 'dashboard'}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              currentView === item.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            } ${!isConnected && item.id !== 'settings' && item.id !== 'dashboard' ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">狀態</p>
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-sm font-medium">{isConnected ? '已連線' : '未連線'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;