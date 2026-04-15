import {
  suma,
  resta,
  multiplicacion,
  division
} from './calculos.js';

import {
  obtenerClima,
  obtenerTemperatura,
  obtenerHumedad,
  obtenerProbabilidadLluvia
} from './tiempo.js';

console.log("=== COMPONENTE GENERAL ===");

// CÁLCULOS
console.log("\n--- CÁLCULOS ---");
console.log("5 + 3 =", suma(5, 3));
console.log("8 - 6 =", resta(8, 6));
console.log("3 * 11 =", multiplicacion(3, 11));
console.log("30 / 5 =", division(30, 5));

// CLIMA
console.log("\n--- CLIMA ---");
console.log("Estado:", obtenerClima());
console.log("Temperatura:", obtenerTemperatura() + "°C");
console.log("Humedad:", obtenerHumedad() + "%");
console.log("Probabilidad de lluvia:", obtenerProbabilidadLluvia() + "%");