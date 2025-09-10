const { Router } = require('express');
const { postLogin } = require('./modules/auth/controller');
const { requireAuth } = require('./middleware/auth');
const { requireRole } = require('./middleware/roles');

const r = Router();

// Auth
r.post('/auth/login', postLogin);

// Ejemplo protegido (solo Admin)
r.get('/users', requireAuth, requireRole('Admin'), async (_req, res) => {
  res.json([]); // luego implementamos
});

module.exports = r;
