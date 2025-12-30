import React, { useState, useEffect, useRef } from 'react';
import { AutomationRule, UserAccount } from '../types';

interface SimulationProps {
  rules: AutomationRule[];
  account: UserAccount;
}

interface Comment {
  id: number;
  username: string;
  text: string;
  isBot: boolean;
  avatar: string;
}

const Simulation: React.FC<SimulationProps> = ({ rules, account }) => {
  const [comments, setComments] = useState<Comment[]>([
    { id: 1, username: 'sarah_styles', text: '這看起來太棒了！😍', isBot: false, avatar: 'https://picsum.photos/30' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const commentsEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [comments, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newComment: Comment = {
      id: Date.now(),
      username: 'simulation_user',
      text: inputValue,
      isBot: false,
      avatar: 'https://picsum.photos/32'
    };

    setComments(prev => [...prev, newComment]);
    const userText = inputValue.toLowerCase();
    setInputValue('');

    // Check for triggers
    const matchedRule = rules.find(rule => 
      rule.isActive && rule.keywords.some(keyword => userText.includes(keyword.toLowerCase()))
    );

    if (matchedRule) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setComments(prev => [...prev, {
          id: Date.now() + 1,
          username: account.username,
          text: matchedRule.response,
          isBot: true,
          avatar: account.avatar
        }]);
      }, 1500);
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 bg-slate-50 overflow-hidden">
      <div className="max-w-md w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden border-8 border-slate-900 h-[800px] flex flex-col relative">
        {/* Phone Notch/Header */}
        <div className="bg-slate-50 border-b p-4 flex justify-between items-center sticky top-0 z-10">
          <div className="font-bold text-sm">9:41</div>
          <div className="font-bold">貼文</div>
          <div className="w-16"></div>
        </div>

        {/* Post Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
          <div className="p-3 flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-orange-500 p-[2px]">
              <div className="w-full h-full bg-white rounded-full p-[2px]">
                <img src={account.avatar} className="w-full h-full rounded-full object-cover" alt="profile" />
              </div>
            </div>
            <span className="font-semibold text-sm">{account.username}</span>
          </div>
          
          <img src="https://picsum.photos/400/400" className="w-full aspect-square object-cover" alt="post" />

          <div className="p-3">
            <div className="flex space-x-4 mb-2">
              <span className="text-2xl">❤️</span>
              <span className="text-2xl">💬</span>
              <span className="text-2xl">🚀</span>
            </div>
            <p className="text-sm">
              <span className="font-semibold">{account.username}</span> 試著在下方輸入像 <span className="font-mono bg-indigo-100 px-1 rounded text-indigo-700">{rules.map(r => r.keywords[0]).join(', ')}</span> 這樣的關鍵字來測試自動化功能！👇
            </p>
          </div>

          <div className="border-t border-gray-100">
            <div className="p-3 space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className={`flex space-x-2 ${comment.isBot ? 'bg-indigo-50/50 -mx-3 px-3 py-2' : ''}`}>
                  <img src={comment.avatar} className="w-8 h-8 rounded-full object-cover flex-shrink-0" alt="avatar" />
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold mr-2">{comment.username}</span>
                      {comment.text}
                    </p>
                    <div className="flex space-x-3 mt-1 text-xs text-gray-500">
                      <span>2分鐘</span>
                      <span>回覆</span>
                    </div>
                  </div>
                  <div className="text-xs">❤️</div>
                </div>
              ))}
              {isTyping && (
                <div className="flex space-x-2 bg-indigo-50/50 -mx-3 px-3 py-2">
                   <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-orange-500 p-[2px]">
                      <div className="w-full h-full bg-white rounded-full p-[2px]">
                        <img src={account.avatar} className="w-full h-full rounded-full object-cover" alt="bot" />
                      </div>
                   </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              )}
              <div ref={commentsEndRef} />
            </div>
          </div>
        </div>

        {/* Comment Input */}
        <div className="absolute bottom-0 w-full bg-white border-t p-3 flex items-center space-x-3">
          <img src="https://picsum.photos/32" className="w-8 h-8 rounded-full" alt="me" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="留言..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="text-blue-500 font-semibold text-sm disabled:opacity-50"
          >
            發佈
          </button>
        </div>
      </div>
      
      <div className="mt-6 text-center text-gray-500">
        <p className="font-medium">即時模擬器</p>
        <p className="text-sm">在此測試您設定的關鍵字觸發。</p>
      </div>
    </div>
  );
};

export default Simulation;