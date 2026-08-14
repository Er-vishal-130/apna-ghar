// In-Memory Chat History
const CHAT_MESSAGES = [
  {
    id: 'msg_1',
    pg_id: 'pg-101',
    sender_id: 'usr_tenant_1',
    sender_name: 'Alex Johnson',
    sender_role: 'tenant',
    text: 'Hi Rajesh! Is double sharing room available starting 1st Sept?',
    timestamp: '10:30 AM'
  },
  {
    id: 'msg_2',
    pg_id: 'pg-101',
    sender_id: 'usr_owner_1',
    sender_name: 'Rajesh Kumar (Owner)',
    sender_role: 'owner',
    text: 'Hello Alex! Yes, 2 beds are currently open in 4th block. Includes 3 meals & 300Mbps WiFi.',
    timestamp: '10:32 AM'
  }
];

function getChatHistory(req, res) {
  const { pgId } = req.query;
  if (pgId) {
    const filtered = CHAT_MESSAGES.filter(m => m.pg_id === pgId);
    return res.json({ messages: filtered });
  }
  return res.json({ messages: CHAT_MESSAGES });
}

function saveChatMessage(msgObj) {
  const newMsg = {
    id: `msg_${Date.now()}`,
    pg_id: msgObj.pg_id || 'pg-101',
    sender_id: msgObj.sender_id || 'usr_tenant_1',
    sender_name: msgObj.sender_name || 'Tenant User',
    sender_role: msgObj.sender_role || 'tenant',
    text: msgObj.text || '',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  CHAT_MESSAGES.push(newMsg);
  return newMsg;
}

module.exports = { getChatHistory, saveChatMessage, CHAT_MESSAGES };
