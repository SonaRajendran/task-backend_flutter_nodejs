const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();


const http = require('http').Server(app);
const io = require('socket.io')(http, {
  cors: { origin: '*' }
});

const sequelize = require('./config/db');

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Import routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));

io.on('connection', socket => {
  console.log('Client connected');
});

sequelize.sync().then(() => {
  http.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
});
