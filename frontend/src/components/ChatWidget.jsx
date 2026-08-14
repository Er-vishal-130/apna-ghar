import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, X, Send, User, Building, Bot } from 'lucide-react';

export default function ChatWidget() {
  const { activeChatPg, setActiveChatPg, currentUser, socket } = useApp();
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!activeChatPg) return;

    // Fetch initial chat history
    fetch(`http://localhost:5000/api/chat/history?pgId=${activeChatPg.id}`)
      .then(res => res.json())
      .then(data => setMessages(data.messages || []))
      .catch(() => {});

    if (socket) {
      socket.emit('join_pg_room', activeChatPg.id);

      const handleReceiveMsg = (msg) => {
        if (msg.pg_id === activeChatPg.id) {
          setMessages((prev) => [...prev, msg]);
        }
      };

      socket.on('receive_chat_message', handleReceiveMsg);
      return () => socket.off('receive_chat_message', handleReceiveMsg);
    }
  }, [activeChatPg, socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!activeChatPg) return null;

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const msgPayload = {
      pg_id: activeChatPg.id,
      sender_id: currentUser.id,
      sender_name: currentUser.name,
      sender_role: currentUser.role,
      text: inputText
    };

    if (socket) {
      socket.emit('send_chat_message', msgPayload);
    } else {
      // Fallback local update
      setMessages((prev) => [
        ...prev,
        {
          id: `msg_${Date.now()}`,
          ...msgPayload,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }

    setInputText('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 w-full max-w-sm glass-panel rounded-2xl border border-indigo-500/40 shadow-2xl overflow-hidden flex flex-col h-[480px] animate-fade-in">
      
      {/* Header */}
      <div className="p-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-cyan-400 font-bold">
            <Building className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-bold text-xs text-white line-clamp-1">{activeChatPg.name}</h4>
            <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" /> Live Socket.io Room Active
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveChatPg(null)}
          className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-slate-950/60 text-xs">
        {messages.map((m, i) => {
          const isMe = m.sender_id === currentUser.id;
          const isBot = m.sender_id === 'usr_owner_auto';

          return (
            <div key={i} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              <div className="flex items-center gap-1 text-[10px] text-slate-400 mb-1 px-1">
                {isBot ? <Bot className="h-3 w-3 text-cyan-400" /> : <User className="h-3 w-3 text-indigo-400" />}
                <span>{m.sender_name}</span>
                <span className="text-slate-600">• {m.timestamp || 'Now'}</span>
              </div>
              
              <div
                className={`max-w-[82%] px-3 py-2 rounded-2xl leading-relaxed ${
                  isMe
                    ? 'bg-indigo-600 text-white rounded-br-none font-medium'
                    : isBot
                    ? 'bg-slate-800 text-cyan-200 border border-cyan-500/30 rounded-bl-none font-medium'
                    : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none'
                }`}
              >
                {m.text}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSendMessage} className="p-2.5 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask owner about rooms, wifi, deposit..."
          className="flex-1 bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

    </div>
  );
}
