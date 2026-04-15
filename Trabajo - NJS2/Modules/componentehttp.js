import http from 'http';
import fs from 'fs';
import path from 'path';

// Ruta al HTML
const rutaHTML = path.resolve('public/index.html');

// Crear servidor
const servidor = http.createServer((req, res) => {

  fs.readFile(rutaHTML, 'utf-8', (err, data) => {

    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error al leer el archivo HTML');
      return;
    }

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(data);
  });

});

// Levantar servidor
servidor.listen(3000, () => {
  console.log("Servidor HTTP corriendo en http://localhost:3000");
});