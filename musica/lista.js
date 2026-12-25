/* BIBLIOTECA DE MÚSICA DE BOMBERBOT
   Para cambiar una canción: sube el MP3 a esta carpeta (musica) y escribe aquí su nombre.
   Para agregar una a un mundo que no tiene: copia un renglón y cambia "mundos".
   Mundos: 0 Prado, 1 Fundición, 2 Glaciar, 3 Ciudad Neón, 4 Fortaleza Omega, 5 Núcleo Volcánico,
           6 Templo Celeste, 7 Puerto Pirata, 8 Estación Órbita, 9 Templo del Sol, 10 Feria Mecánica,
           11 Inframundo y Abismo, 12 Paititi, 13 Nadir y el Refugio
   Usos especiales: "portada" (inicio y menús), "jefe" (peleas de jefe) y "taller" (resultados y mejoras).
   Lo que no esté en la lista usa la música sintetizada del propio juego. */
window.MUSICA = [
  { archivo: 'portada.mp3', titulo: 'First Step at Sunrise',   uso: 'portada' },
  { archivo: 'bosque.mp3',  titulo: 'Morning Meadow Trek',     mundos: [0] },
  { archivo: 'fuego.mp3',   titulo: 'Blast Pattern Red',       mundos: [1, 5] },
  { archivo: 'hielo.mp3',   titulo: 'Frostbite Sprint',        mundos: [2] },
  { archivo: 'pirata.mp3',  titulo: 'Plunder Under the Plank', mundos: [7] },
  { archivo: 'espacio.mp3', titulo: 'Warp Gate Ascent',        mundos: [8, 13] },
  { archivo: 'circo.mp3',   titulo: 'The Big Top Gauntlet',    mundos: [10] },
  { archivo: 'jefe.mp3',    titulo: 'Hazard Zone Dash',        uso: 'jefe', mundos: [11] }
];
