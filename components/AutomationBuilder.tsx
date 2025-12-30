import React, { useState } from 'react';
import { AutomationRule } from '../types';
import { generateReplySuggestions } from '../services/geminiService';

interface AutomationBuilderProps {
  rules: AutomationRule[];
  setRules: React.Dispatch<React.SetStateAction<AutomationRule[]>>;
}

const AutomationBuilder: React.FC<AutomationBuilderProps> = ({ rules, setRules }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentRule, setCurrentRule] = useState<Partial<AutomationRule>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const handleEdit = (rule: AutomationRule) => {
    setCurrentRule(rule);
    setIsEditing(true);
    setAiSuggestions([]);
  };

  const handleCreate = () => {
    setCurrentRule({
      id: Date.now().toString(),
      name: '新自動化規則',
      keywords: [],
      response: '',
      isActive: true,
      triggerType: 'comment',
      createdAt: Date.now(),
    });
    setIsEditing(true);
    setAiSuggestions([]);
  };

  const handleSave = () => {
    if (!currentRule.name || !currentRule.response) return;

    setRules((prev) => {
      const exists = prev.find((r) => r.id === currentRule.id);
      if (exists) {
        return prev.map((r) => (r.id === currentRule.id ? (currentRule as AutomationRule) : r));
      }
      return [...prev, currentRule as AutomationRule];
    });
    setIsEditing(false);
  };

  const handleDelete = (id: string) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
  };

  const handleGenerateAI = async () => {
    if (!currentRule.keywords || currentRule.keywords.length === 0) return;
    setIsGenerating(true);
    const suggestions = await generateReplySuggestions(currentRule.keywords);
    setAiSuggestions(suggestions);
    setIsGenerating(false);
  };

  const toggleStatus = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r));
  };

  if (isEditing) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">
              {currentRule.id ? '編輯規則' : '新增規則'}
            </h2>
            <button
              onClick={() => setIsEditing(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              取消
            </button>
          </div>

          <div className="p-8 space-y-8">
            {/* Rule Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">規則名稱</label>
              <input
                type="text"
                value={currentRule.name}
                onChange={(e) => setCurrentRule({ ...currentRule, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                placeholder="例如：價格詢問回覆"
              />
            </div>

            {/* Triggers */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                關鍵字 <span className="text-gray-400 font-normal">(當留言包含任一關鍵字時觸發)</span>
              </label>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <input
                  type="text"
                  value={currentRule.keywords?.join(', ')}
                  onChange={(e) =>
                    setCurrentRule({
                      ...currentRule,
                      keywords: e.target.value.split(',').map((k) => k.trim()).filter(Boolean),
                    })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="價格, 多少錢, 費用 (用逗號分隔)"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {currentRule.keywords?.map((k, i) => (
                    <span key={i} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="relative">
              <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-semibold text-gray-700">自動回覆訊息</label>
                 <button
                    onClick={handleGenerateAI}
                    disabled={isGenerating || !currentRule.keywords?.length}
                    className="text-xs flex items-center space-x-1 bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-3 py-1.5 rounded-full hover:shadow-md transition disabled:opacity-50"
                  >
                    <span>✨</span>
                    <span>{isGenerating ? '思考中...' : 'AI 自動生成'}</span>
                 </button>
              </div>
             
              <textarea
                value={currentRule.response}
                onChange={(e) => setCurrentRule({ ...currentRule, response: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="在此輸入您的回覆..."
              />
              
              {/* AI Suggestions */}
              {aiSuggestions.length > 0 && (
                <div className="mt-4 animate-fade-in">
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-bold mb-2">AI 建議</p>
                  <div className="grid gap-2">
                    {aiSuggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentRule({...currentRule, response: suggestion})}
                        className="text-left p-3 bg-purple-50 hover:bg-purple-100 text-purple-900 rounded-lg text-sm transition border border-purple-100"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-gray-100 flex justify-end space-x-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-6 py-2.5 rounded-lg text-gray-600 font-medium hover:bg-gray-100 transition"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                disabled={!currentRule.name || !currentRule.response}
                className="px-6 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 disabled:opacity-50"
              >
                儲存設定
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">自動化規則</h1>
          <p className="text-gray-500 mt-1">管理您的貼文觸發條件與自動回覆。</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
        >
          <span className="text-xl">+</span>
          <span className="font-semibold">建立規則</span>
        </button>
      </div>

      <div className="grid gap-6">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className={`bg-white rounded-xl p-6 border transition-all duration-200 flex flex-col md:flex-row items-start md:items-center justify-between group ${
              rule.isActive ? 'border-gray-200 shadow-sm hover:shadow-md' : 'border-gray-100 bg-gray-50 opacity-75'
            }`}
          >
            <div className="flex-1 space-y-2 mb-4 md:mb-0">
              <div className="flex items-center space-x-3">
                <h3 className="text-lg font-bold text-gray-900">{rule.name}</h3>
                <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${rule.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
                  {rule.isActive ? '啟用' : '暫停'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                <span className="font-medium text-gray-400 uppercase text-xs tracking-wider">關鍵字:</span>
                {rule.keywords.map((k, i) => (
                  <span key={i} className="bg-gray-100 px-2 py-0.5 rounded text-gray-700">
                    {k}
                  </span>
                ))}
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-600 max-w-2xl">
                <span className="font-medium text-gray-400 uppercase text-xs tracking-wider mt-0.5">回覆:</span>
                <span className="truncate block">{rule.response}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
               {/* Toggle Switch */}
               <button 
                onClick={() => toggleStatus(rule.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${rule.isActive ? 'bg-indigo-600' : 'bg-gray-200'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${rule.isActive ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>

              <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEdit(rule)}
                  className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                >
                  編輯
                </button>
                <button
                  onClick={() => handleDelete(rule.id)}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  刪除
                </button>
              </div>
            </div>
          </div>
        ))}

        {rules.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
            <div className="text-6xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-900">尚無自動化規則</h3>
            <p className="text-gray-500 mt-2 mb-6">建立您的第一個規則以開始自動回覆。</p>
            <button
              onClick={handleCreate}
              className="bg-indigo-50 text-indigo-700 px-6 py-2 rounded-lg font-medium hover:bg-indigo-100"
            >
              建立規則
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AutomationBuilder;