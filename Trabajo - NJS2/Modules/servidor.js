import http from "http";
import fs from "fs";
import path from "path";
import { URL } from "url";

import { generarMenu } from "./menu.js";
import * as calc from "./calculos.js";
import * as clima from "./tiempo.js";
import { upperCase } from "upper-case";

const puerto = 3000;

function cargarPagina(nombreArchivo, contenidoExtra, res) {
  const ruta = path.resolve("public", nombreArchivo);

  fs.readFile(ruta, "utf-8", (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end("<h1>404</h1>");
      return;
    }

    const menuHTML = generarMenu();

    // IMPORTANTE: Inyectamos el meta viewport para que el móvil lo reconozca
    let contenidoFinal = data.replace(
      "</head>",
      '<meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="stylesheet" href="/styles.css"></head>',
    );

    contenidoFinal = contenidoFinal.replace(
      "<body>",
      `<body>${menuHTML}<main>${contenidoExtra}</main>`,
    );

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(contenidoFinal);
  });
}

const servidor = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/styles.css") {
    const rutaCSS = path.resolve("public/styles.css");
    fs.readFile(rutaCSS, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end();
        return;
      }
      res.writeHead(200, { "Content-Type": "text/css" });
      res.end(data);
    });
    return;
  }

  switch (url.pathname) {
    case "/":
      cargarPagina(
        "index.html",
        `<h1>${upperCase("Inicio")}</h1><p>Panel de administración de Node.js.</p>`,
        res,
      );
      break;
    case "/calculos":
      cargarPagina(
        "punto1.html",
        `<h2>Cálculos</h2><ul><li><b>Suma:</b> ${calc.suma(10, 5)}</li><li><b>Multiplicación:</b> ${calc.multiplicacion(2, 8)}</li></ul>`,
        res,
      );
      break;
    case "/clima":
      cargarPagina(
        "punto2.html",
        `<h2>Clima</h2><ul><li><b>Estado:</b> ${clima.obtenerClima()}</li><li><b>Temp:</b> ${clima.obtenerTemperatura()}°C</li></ul>`,
        res,
      );
      break;
    case "/url-info":
      cargarPagina(
        "punto3.html",
        `<h2>URL Info</h2><ul><li><b>Host:</b> ${url.host}</li><li><b>Path:</b> ${url.pathname}</li></ul>`,
        res,
      );
      break;
    case "/sistema":
      cargarPagina(
        "index.html",
        `<h2>Sistema</h2><p>Servidor activo en puerto ${puerto}.</p>`,
        res,
      );
      break;
    default:
      cargarPagina("error.html", "<h2>Error 404</h2>", res);
      break;
  }
});

servidor.listen(puerto, () => {
  console.log(`Servidor en: http://localhost:${puerto}`);
});
