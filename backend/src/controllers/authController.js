const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middleware/authMiddleware');

// Mock User Database with Role-Based Accounts
const USERS = [
  {
    id: 'usr_tenant_1',
    name: 'Alex Johnson',
    email: 'tenant@smartstays.ai',
    password: 'password123',
    role: 'tenant',
    phone: '+91 98765 11111',
    preferences: { budget: 9000, max_distance: 3.0, gender_policy: 'Unisex', req_wifi: true, req_ac: true }
  },
  {
    id: 'usr_owner_1',
    name: 'Rajesh Kumar (Owner)',
    email: 'owner@smartstays.ai',
    password: 'password123',
    role: 'owner',
    phone: '+91 98765 43210',
    owned_pg_ids: ['pg-101', 'pg-103']
  },
  {
    id: 'usr_admin_1',
    name: 'System Admin',
    email: 'admin@smartstays.ai',
    password: 'password123',
    role: 'admin',
    phone: '+91 99999 00000'
  }
];

function loginUser(req, res) {
  const { email, password, role } = req.body;
  const user = USERS.find(u => u.email.toLowerCase() === (email || '').toLowerCase());

  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({
    message: 'Login successful',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      preferences: user.preferences
    }
  });
}

function registerUser(req, res) {
  const { name, email, password, role, phone } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const existing = USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: 'User with this email already exists' });
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    name,
    email,
    password,
    role: role || 'tenant',
    phone: phone || '+91 90000 00000',
    preferences: { budget: 8500, max_distance: 4.0 }
  };

  USERS.push(newUser);

  const token = jwt.sign(
    { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.status(201).json({
    message: 'User registered successfully',
    token,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
  });
}

function getCurrentUser(req, res) {
  const user = USERS.find(u => u.id === req.user.id);
  if (!user) {
    return res.json({ user: req.user });
  }
  return res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      preferences: user.preferences
    }
  });
}

module.exports = { loginUser, registerUser, getCurrentUser, USERS };
