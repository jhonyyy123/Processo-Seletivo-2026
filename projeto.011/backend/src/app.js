require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const errorHandler = require('./middlewares/errorHandler');

app.use(errorHandler);

app.use(cors());
app.use(express.json());

app.use('/books', bookRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT} 🚀`);
});

