const express = require('express');
const cors = require('cors');

require('dotenv').config();

const { connectDB } = require('./config/db');

const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'API App Contactos funcionando'
    });
});

app.use('/api/auth', authRoutes);
const contactosRoutes = require('./routes/contactosRoutes');

app.use('/api/contactos', contactosRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {

    console.log(`Servidor corriendo en puerto ${PORT}`);

    await connectDB();
});