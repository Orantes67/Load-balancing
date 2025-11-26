// main.js

// 1. Importar el módulo de Express
const express = require('express');

// 2. Crear una instancia de la aplicación Express
const app = express();

// 3. Definir el puerto donde escuchará el servidor
const port = 3000;

// --- Definición de Rutas ---

// 4. Manejar las peticiones GET a la ruta raíz (/)
// Cuando un cliente se conecte o haga un GET a http://localhost:3000/
app.get('/', (req, res) => {
    // Enviar el mensaje como respuesta
    res.send('¡Te conectaste al back-end!');
});

// --- Iniciar el Servidor ---

// 5. Iniciar la aplicación y hacer que escuche en el puerto definido
app.listen(port, () => {
    console.log(` Servidor Express escuchando en http://localhost:${port}`);
    console.log('¡Ahora prueba a conectarte abriendo la URL en tu navegador!');
});