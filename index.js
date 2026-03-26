const express = require('express');
const app = express();

// Puerto
const PORT = 3000;

// Ruta principal
app.get('/', (req, res) => {
    res.send('Hola mundo, mi primera API 🚀');
});

// Otra ruta
app.get('/usuario', (req, res) => {
    res.json({
        nombre: "Leonardo",
        id: 5303
    });
});

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});