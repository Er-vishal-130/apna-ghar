const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'smartstays_secret_jwt_key_2026';

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    // For demo convenience, attach default tenant user if no token provided
    req.user = { id: 'usr_tenant_1', email: 'tenant@smartstays.ai', role: 'tenant', name: 'Alex Johnson' };
    return next();
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      req.user = { id: 'usr_tenant_1', email: 'tenant@smartstays.ai', role: 'tenant', name: 'Alex Johnson' };
      return next();
    }
    req.user = user;
    next();
  });
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user && (req.user.role === role || req.user.role === 'admin')) {
      return next();
    }
    return res.status(403).json({ error: 'Access denied: insufficient permissions' });
  };
}

module.exports = { authenticateToken, requireRole, JWT_SECRET };
