import React from 'react';
import { UserAccount } from '../types';

interface SettingsProps {
  isConnected: boolean;
  onToggleConnection: () => void;
  account: UserAccount;
}

const Settings: React.FC<SettingsProps> = ({ isConnected, onToggleConnection, account }) => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">設定</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Instagram 整合</h2>
          <p className="text-gray-500 text-sm mt-1">連結您的專業帳號以啟用自動化功能。</p>
        </div>
        
        <div className="p-8 flex flex-col items-center justify-center text-center">
          {isConnected ? (
            <div className="space-y-6">
              <div className="relative inline-block">
                <img 
                    src={account.avatar} 
                    alt="Profile" 
                    className="w-24 h-24 rounded-full border-4 border-indigo-100 p-1"
                />
                <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">@{account.username}</h3>
                <p className="text-green-600 font-medium bg-green-50 inline-block px-3 py-1 rounded-full text-sm mt-2">
                  ● 已成功連線
                </p>
              </div>
              <div className="max-w-md mx-auto text-gray-500 text-sm">
                您的帳號已準備就緒。我們正在監聽您最近貼文的留言事件。
              </div>
              <button
                onClick={onToggleConnection}
                className="px-6 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 font-medium transition"
              >
                解除連結
              </button>
            </div>
          ) : (
            <div className="space-y-6 py-8">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <span className="text-4xl">📷</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">連結 Instagram</h3>
              <p className="max-w-md text-gray-500 mx-auto">
                授權讀取留言與發佈回覆的權限。這是機器人運作所必需的。
              </p>
              <button
                onClick={onToggleConnection}
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition transform hover:-translate-y-0.5"
              >
                透過 Facebook/Instagram 連結
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-2">回覆延遲</h3>
            <p className="text-sm text-gray-500 mb-4">在機器人回覆前加入自然的延遲時間。</p>
            <select className="w-full border rounded-lg p-2 text-sm bg-gray-50">
                <option>立即</option>
                <option>1 分鐘 (推薦)</option>
                <option>5 分鐘</option>
            </select>
         </div>
         <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-2">運作時間</h3>
            <p className="text-sm text-gray-500 mb-4">僅在特定時間回覆。</p>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>全天候啟用</span>
                <input type="checkbox" checked readOnly className="h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"/>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Settings;