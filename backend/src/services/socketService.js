const { saveChatMessage } = require('../controllers/chatController');

const PYTHON_AI_URL = process.env.PYTHON_AI_URL || 'http://127.0.0.1:8000';

function initSocketService(io) {
  io.on('connection', (socket) => {
    console.log(`[Socket.io] New Client Connected: ${socket.id}`);

    // Join room for specific PG
    socket.on('join_pg_room', (pgId) => {
      socket.join(`pg_${pgId}`);
      console.log(`Client ${socket.id} joined room pg_${pgId}`);
    });

    // Handle tenant / owner chat messages
    socket.on('send_chat_message', (msgData) => {
      const saved = saveChatMessage(msgData);
      
      // Broadcast to everyone in the room
      io.to(`pg_${msgData.pg_id}`).emit('receive_chat_message', saved);
      socket.emit('receive_chat_message', saved);

      // Auto-Assistant owner response generator for demo interactivity
      if (msgData.sender_role === 'tenant') {
        setTimeout(() => {
          const autoReply = saveChatMessage({
            pg_id: msgData.pg_id,
            sender_id: 'usr_owner_auto',
            sender_name: 'Property Manager (Auto-Assistant)',
            sender_role: 'owner',
            text: `Thanks for asking! Regarding your question "${msgData.text.slice(0, 30)}...", rooms are available and visits can be scheduled anytime between 9 AM to 8 PM.`
          });
          io.to(`pg_${msgData.pg_id}`).emit('receive_chat_message', autoReply);
          socket.emit('receive_chat_message', autoReply);
        }, 1500);
      }
    });

    socket.on('disconnect', () => {
      console.log(`[Socket.io] Client Disconnected: ${socket.id}`);
    });
  });

  // Background Stream Generator Broadcaster
  // Fetches live tick from Python stream engine every 5 seconds and broadcasts to all clients
  setInterval(async () => {
    try {
      const res = await fetch(`${PYTHON_AI_URL}/stream/tick`);
      if (res.ok) {
        const liveTick = await res.json();
        io.emit('stream_tick', liveTick);
      }
    } catch (e) {
      // Fallback tick generator if python service offline
      const mockTick = {
        tick_id: Math.floor(Math.random() * 10000),
        timestamp: new Date().toLocaleTimeString(),
        event_type: 'PRICE_SURGE',
        pg_name: 'Starlight Elite Co-Living',
        locality: 'Koramangala',
        message: 'Live Stream Activity: 24 active users browsing PGs in Koramangala'
      };
      io.emit('stream_tick', mockTick);
    }
  }, 5000);
}

module.exports = { initSocketService };
