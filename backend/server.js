const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const VALID_EMAIL = 'test@test.com';
const VALID_PASSWORD = '123456';
const TOKEN = 'mysecrettoken';

//LOGIN

app.post('/login', (req, res) => {
  const { email, password } = req.body || {};

  if (email == VALID_EMAIL && password == VALID_PASSWORD) {
    return res.json({ token: TOKEN });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

//MIDDLEWARE

const auth = (req, res, next) => {
  const token = req.headers.authorization;
  console.log(token);
  if (token === TOKEN) return next();
  res.status(403).json({ message: 'Unauthorised' });
};

//PROTECTED
app.get('/dashboard', auth, (req, res) => {
  res.json({ message: 'Welcome to Dashboard' });
});

app.listen(5000, () => console.log('Server running'));
