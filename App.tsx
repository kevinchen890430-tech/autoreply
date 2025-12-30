import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AutomationBuilder from './components/AutomationBuilder';
import Simulation from './components/Simulation';
import Settings from './components/Settings';
import { AutomationRule, ViewState, UserAccount, Analytics } from './types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('settings');
  const [isConnected, setIsConnected] = useState(false);
  
  // Dummy Initial Data
  const [rules, setRules] = useState<AutomationRule[]>([
    {
      id: '1',
      name: '價格詢問',
      keywords: ['價格', '多少錢', '費用', '$'],
      response: '嗨！👋 這個商品的價格是 $49.99。點擊個人檔案連結查看更多細節！',
      isActive: true,
      triggerType: 'comment',
      createdAt: Date.now()
    },
    {
      id: '2',
      name: '合作邀約',
      keywords: ['合作', '互惠', '推廣', 'DM'],
      response: '謝謝您的興趣！請私訊您的作品集給我們 📩',
      isActive: true,
      triggerType: 'comment',
      createdAt: Date.now()
    }
  ]);

  const [account] = useState<UserAccount>({
    username: 'dr.kevinchen_official',
    avatar: 'https://picsum.photos/200',
    isConnected: false
  });

  const [analytics] = useState<Analytics>({
    repliesSent: 1240,
    activeConversations: 85,
    savedHours: 42
  });

  // Chart Data
  const data = [
    { name: '週一', replies: 40 },
    { name: '週二', replies: 30 },
    { name: '週三', replies: 78 },
    { name: '週四', replies: 45 },
    { name: '週五', replies: 90 },
    { name: '週六', replies: 120 },
    { name: '週日', replies: 100 },
  ];

  const handleToggleConnection = () => {
    // Simulate OAuth Delay
    if (!isConnected) {
      setTimeout(() => {
        setIsConnected(true);
        setCurrentView('dashboard');
      }, 800);
    } else {
      setIsConnected(false);
    }
  };

  const renderDashboard = () => (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">儀表板</h1>
        <p className="text-gray-500">歡迎回來，@{account.username}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-2">已發送回覆</div>
          <div className="text-4xl font-bold text-indigo-600">{analytics.repliesSent}</div>
          <div className="text-green-500 text-sm mt-2 font-medium">↑ 12% 較上週</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-2">節省時間</div>
          <div className="text-4xl font-bold text-purple-600">{analytics.savedHours}小時</div>
          <div className="text-gray-400 text-sm mt-2">基於平均打字速度計算</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-2">啟用規則</div>
          <div className="text-4xl font-bold text-orange-500">{rules.filter(r => r.isActive).length}</div>
          <div className="text-gray-400 text-sm mt-2">運作正常</div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96">
        <h3 className="font-bold text-gray-800 mb-6">活動概覽</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorReplies" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Area type="monotone" dataKey="replies" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorReplies)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isConnected={isConnected} 
      />
      
      <main className="flex-1 md:ml-64 transition-all duration-300">
        {currentView === 'dashboard' && renderDashboard()}
        {currentView === 'automation' && <AutomationBuilder rules={rules} setRules={setRules} />}
        {currentView === 'simulation' && <Simulation rules={rules} account={account} />}
        {currentView === 'settings' && (
          <Settings 
            isConnected={isConnected} 
            onToggleConnection={handleToggleConnection}
            account={account}
          />
        )}
      </main>
    </div>
  );
};

export default App;