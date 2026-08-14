import React, { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const AppContext = createContext();

const BACKEND_URL = 'http://localhost:5000';
const PYTHON_AI_URL = 'http://localhost:8000';

export function AppProvider({ children }) {
  // Current user & role
  const [currentUser, setCurrentUser] = useState({
    id: 'usr_tenant_1',
    name: 'Alex Johnson',
    email: 'tenant@smartstays.ai',
    role: 'tenant', // tenant, owner, admin
    phone: '+91 98765 11111'
  });

  // Active view tab: 'discovery', 'analytics', 'owner'
  const [activeTab, setActiveTab] = useState('discovery');
  
  // Search & Filter state
  const [filters, setFilters] = useState({
    query: '',
    city: 'All Cities',
    budget: 10000,
    maxDistance: 5.0,
    genderPolicy: 'Any',
    reqWifi: true,
    reqAc: false,
    reqFood: true,
    reqPower: true
  });

  // PG recommendations state
  const [pgs, setPgs] = useState([]);
  const [loadingPgs, setLoadingPgs] = useState(false);

  // Selected PG for detail view or XAI modal
  const [selectedPg, setSelectedPg] = useState(null);
  const [showXaiModal, setShowXaiModal] = useState(false);

  // Real-time chat state
  const [activeChatPg, setActiveChatPg] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);

  // Real-Time Event Stream Ticks (from Socket.io)
  const [streamTicks, setStreamTicks] = useState([]);
  const [socket, setSocket] = useState(null);

  // Redis cache performance stats
  const [cacheStats, setCacheStats] = useState(null);

  // Initialize Socket.io Connection
  useEffect(() => {
    const newSocket = io(BACKEND_URL);
    setSocket(newSocket);

    newSocket.on('stream_tick', (tick) => {
      setStreamTicks((prev) => [tick, ...prev.slice(0, 19)]);
    });

    newSocket.on('receive_chat_message', (msg) => {
      setChatMessages((prev) => [...prev, msg]);
    });

    return () => newSocket.close();
  }, []);

  // Fetch AI Recommendations
  const fetchRecommendations = async (overrideFilters = null) => {
    setLoadingPgs(true);
    const activeFilters = overrideFilters || filters;
    
    try {
      const res = await fetch(`${BACKEND_URL}/api/pgs/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser.id,
          budget: Number(activeFilters.budget),
          max_distance: Number(activeFilters.maxDistance),
          gender_policy: activeFilters.genderPolicy,
          req_wifi: activeFilters.reqWifi,
          req_ac: activeFilters.reqAc,
          req_food: activeFilters.reqFood,
          req_power: activeFilters.reqPower,
          city: activeFilters.city === 'All Cities' ? null : activeFilters.city,
          query: activeFilters.query
        })
      });

      if (res.ok) {
        const data = await res.json();
        setPgs(data.recommendations || []);
        if (data._cache_stats) setCacheStats(data._cache_stats);
      }
    } catch (e) {
      console.error('Error fetching recommendations:', e);
    } finally {
      setLoadingPgs(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [filters.city, filters.genderPolicy, filters.reqWifi, filters.reqAc, filters.reqFood, filters.reqPower]);

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      activeTab,
      setActiveTab,
      filters,
      setFilters,
      pgs,
      loadingPgs,
      fetchRecommendations,
      selectedPg,
      setSelectedPg,
      showXaiModal,
      setShowXaiModal,
      activeChatPg,
      setActiveChatPg,
      chatMessages,
      setChatMessages,
      streamTicks,
      cacheStats,
      socket
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
