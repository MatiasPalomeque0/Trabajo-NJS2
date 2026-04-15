    import { URL } from 'url';

// URL de ejemplo
const miURL = new URL('https://www.ejemplo.com:8080/ruta/pagina?nombre=matias&edad=20');

// Mostrar partes de la URL
console.log("=== COMPONENTE URL ===\n");
console.log("URL completa:", miURL.href);
console.log("Protocolo:", miURL.protocol);
console.log("Host:", miURL.host);
console.log("Hostname:", miURL.hostname);
console.log("Puerto:", miURL.port);
console.log("Path:", miURL.pathname);
console.log("Query string:", miURL.search);
console.log("Parámetros:");
console.log("  nombre:", miURL.searchParams.get('nombre'));
console.log("  edad:", miURL.searchParams.get('edad'));