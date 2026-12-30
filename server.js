const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');

const app = express();
app.use(logger);
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send('Welcome to the Book Server');
});

app.use('/books', bookRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});