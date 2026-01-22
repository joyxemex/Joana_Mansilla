//Requerimientos
/*1. Estructura de Datos
a) Crear un array de objetos llamado libros que contenga al menos 10 libros. 
Cada libro debe tener las siguientes propiedades:
✔ id (número)
✔ título (string),
✔ autor (string),
✔ año (número),
✔ género (string),
✔ disponible (booleano).
b) Crear un array de objetos llamado usuarios con al menos 5 usuarios. Cada usuario debe tener:
✔ id (número)
✔ nombre (string)
✔ email (string)
✔ librosPrestados (array de ids de libros).*/

// Importamos la librería para leer datos desde consola
const prompt = require('prompt-sync')();

// Creamos un array llamado libros que contiene objetos libro
let libros = [
  {
    id: 1,                 // Identificador único del libro
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    anio: 1967,
    genero: "Novela",
    disponible: true       // Indica si el libro está disponible para préstamo
  },
  {
    id: 2,
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    anio: 1943,
    genero: "Fantasía",
    disponible: true
  },
  {
    id: 3,
    titulo: "1984",
    autor: "George Orwell",
    anio: 1949,
    genero: "Distopía",
    disponible: true
  },
  {
    id: 4,
    titulo: "Don Quijote",
    autor: "Miguel de Cervantes",
    anio: 1605,
    genero: "Novela",
    disponible: true
  },
  {
    id: 5,
    titulo: "Fahrenheit 451",
    autor: "Ray Bradbury",
    anio: 1953,
    genero: "Ciencia ficción",
    disponible: true
  },
  {
    id: 6,
    titulo: "Rayuela",
    autor: "Julio Cortázar",
    anio: 1963,
    genero: "Novela",
    disponible: true
  },
  {
    id: 7,
    titulo: "La metamorfosis",
    autor: "Franz Kafka",
    anio: 1915,
    genero: "Ficción",
    disponible: true
  },
  {
    id: 8,
    titulo: "El Hobbit",
    autor: "J.R.R. Tolkien",
    anio: 1937,
    genero: "Fantasía",
    disponible: true
  },
  {
    id: 9,
    titulo: "Orgullo y prejuicio",
    autor: "Jane Austen",
    anio: 1813,
    genero: "Romance",
    disponible: true
  },
  {
    id: 10,
    titulo: "Crónica de una muerte anunciada",
    autor: "Gabriel García Márquez",
    anio: 1981,
    genero: "Novela",
    disponible: true
  }
];
//Array de usuarios (5 usuarios)

// Creamos un array llamado usuarios
let usuarios = [
  {
    id: 1,
    nombre: "Ana Pérez",
    email: "ana@mail.com",
    librosPrestados: []    // Guarda los ids de los libros prestados
  },
  {
    id: 2,
    nombre: "Juan López",
    email: "juan@mail.com",
    librosPrestados: []
  },
  {
    id: 3,
    nombre: "María Gómez",
    email: "maria@mail.com",
    librosPrestados: []
  },
  {
    id: 4,
    nombre: "Lucas Díaz",
    email: "lucas@mail.com",
    librosPrestados: []
  },
  {
    id: 5,
    nombre: "Sofía Torres",
    email: "sofia@mail.com",
    librosPrestados: []
  }
];
//2. FUNCIONES DE GESTIÓN DE LIBROS

/* 
a) Implementar una función agregarLibro(id, titulo, autor, anio, genero) que agregue 
un nuevo libro al array libros.
b) Crear una función buscarLibro(criterio, valor) que permita buscar 
libros por título, autor o género utilizando el algoritmo de búsqueda lineal.
c) Desarrollar una función ordenarLibros(criterio) que ordene los 
libros por título o año utilizando el algoritmo de ordenamiento
 burbuja (bubble sort) y luego muestre los libros ordenados en la consola.
d) Desarrollar una función borrarLibro(id) que elimine el libro que se le pase por parámetro.
 */


//a) Agregar libro

function agregarLibro(id, titulo, autor, anio, genero) {
  // Creamos un nuevo objeto libro
  let nuevoLibro = {
    id: id,
    titulo: titulo,
    autor: autor,
    anio: anio,
    genero: genero,
    disponible: true
  };

  // Agregamos el libro al array libros
  libros.push(nuevoLibro);
}
//b) Buscar libro (búsqueda lineal)

function buscarLibro(criterio, valor) {
  let resultados = [];

  // Recorremos todos los libros uno por uno
  for (let i = 0; i < libros.length; i++) {
    // Comparamos el criterio con el valor buscado
    if (libros[i][criterio].toLowerCase() === valor.toLowerCase()) {
      resultados.push(libros[i]);
    }
  }

  return resultados; // Devolvemos los libros encontrados
}
//c) Ordenar libros (Bubble Sort)

function ordenarLibros(criterio) {
  // Algoritmo de ordenamiento burbuja
  for (let i = 0; i < libros.length - 1; i++) {
    for (let j = 0; j < libros.length - 1 - i; j++) {
      // Comparamos dos libros consecutivos
      if (libros[j][criterio] > libros[j + 1][criterio]) {
        // Intercambiamos los libros
        let temp = libros[j];
        libros[j] = libros[j + 1];
        libros[j + 1] = temp;
      }
    }
  }

  // Mostramos el resultado ordenado
  console.log(libros);
}

//d) Borrar libro

function borrarLibro(id) {
  // Filtramos todos los libros menos el que tenga el id indicado
  libros = libros.filter(libro => libro.id !== id);
}
// 3. GESTIÓN DE USUARIOS
/*
a) Implementar una función registrarUsuario(nombre, email) que agregue un nuevo 
usuario al array usuarios.
b) Implementar una función mostrarTodosLosUsuarios() que me devuelva el array 
completo de usuarios
c) Crear una función buscarUsuario(email) que devuelva la información 
de un usuario dado su email.
d) Implementar una función borrarUsuario(nombre, email) que elimine el usuario seleccionado.
*/

//a) Registrar usuario

function registrarUsuario(nombre, email) {
  let nuevoUsuario = {
    id: usuarios.length + 1, // Generamos un id automático
    nombre: nombre,
    email: email,
    librosPrestados: []
  };

  usuarios.push(nuevoUsuario);
}
//b) Mostrar todos los usuarios

function mostrarTodosLosUsuarios() {
  return usuarios;
}
//c) Buscar usuario por email

function buscarUsuario(email) {
  // Buscamos el usuario que coincida con el email
  return usuarios.find(usuario => usuario.email === email);
}
//d) Borrar usuario

function borrarUsuario(nombre, email) {
  // Eliminamos el usuario que coincida con nombre y email
  usuarios = usuarios.filter(
    usuario => usuario.nombre !== nombre || usuario.email !== email
  );
}
//4. SISTEMA DE PRÉSTAMOS
/*

a) Desarrollar una función prestarLibro(idLibro, idUsuario) que marque un libro 
como no disponible y lo agregue a la lista de libros prestados del usuario.
b) Implementar una función devolverLibro(idLibro, idUsuario) que marque un libro
 como disponible y lo elimine de la lista de libros prestados del usuario.

*/
//a) Prestar libro

function prestarLibro(idLibro, idUsuario) {
  let libro = libros.find(l => l.id === idLibro);
  let usuario = usuarios.find(u => u.id === idUsuario);

  // Verificamos que el libro exista y esté disponible
  if (libro && usuario && libro.disponible) {
    libro.disponible = false;             // Marcamos el libro como no disponible
    usuario.librosPrestados.push(idLibro); // Agregamos el libro al usuario
  }
}
//b) Devolver libro

function devolverLibro(idLibro, idUsuario) {
  let libro = libros.find(l => l.id === idLibro);
  let usuario = usuarios.find(u => u.id === idUsuario);

  if (libro && usuario) {
    libro.disponible = true; // El libro vuelve a estar disponible

    // Quitamos el libro del array de libros prestados
    usuario.librosPrestados = usuario.librosPrestados.filter(
      id => id !== idLibro
    );
  }
}
//5. REPORTES
/*
a) Crear una función generarReporteLibros() que utilice métodos 
avanzados de arrays (.map(), .fi lter(), .reduce()) para generar un 
reporte con la siguiente información:
✔ Cantidad total de libros.
✔ Cantidad de libros prestados.
✔ Cantidad de libros por género.
✔ Libro más antiguo y más nuevo
*/
function generarReporteLibros() {
  // Cantidad total de libros
  let totalLibros = libros.length;

  // Cantidad de libros prestados
  let librosPrestados = libros.filter(libro => !libro.disponible).length;

  // Cantidad de libros por género
  let librosPorGenero = libros.reduce((acc, libro) => {
    acc[libro.genero] = (acc[libro.genero] || 0) + 1;
    return acc;
  }, {});

  // Libro más antiguo
  let libroMasAntiguo = libros.reduce((a, b) => a.anio < b.anio ? a : b);

  // Libro más nuevo
  let libroMasNuevo = libros.reduce((a, b) => a.anio > b.anio ? a : b);

  // Retornamos el reporte completo
  return {
    totalLibros,
    librosPrestados,
    librosPorGenero,
    libroMasAntiguo,
    libroMasNuevo
  };
}

/*
6. IDENTIFICACION AVANZADA DE LIBROS
a) Implementar una función librosConPalabrasEnTitulo() que identifique 
y muestre todos los libros cuyo título contiene más de una palabra 
(no títulos que contengan números ni otros caracteres).
b) La función debe devolver un array con los títulos de esos libros
 y mostrarlo en la consola.
*/

function librosConPalabrasEnTitulo() {
  // Filtramos los libros que cumplan la condición
  const resultado = libros
    .filter(libro => {
      // Expresión regular: solo letras y espacios
      const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

      // Verificamos que el título tenga solo letras y espacios
      if (!regex.test(libro.titulo)) return false;

      // Separamos el título por espacios
      const palabras = libro.titulo.trim().split(" ");

      // Debe tener más de una palabra
      return palabras.length > 1;
    })
    // Devolvemos solo los títulos
    .map(libro => libro.titulo);

  console.log("Libros con más de una palabra en el título:");
  console.log(resultado);

  return resultado;
}


//7. CÁLCULOS ESTADÍSTICOS
/*
a) Desarrollar una función calcularEstadisticas() que utilice el objeto
 Math para calcular y mostrar:
✔ Promedio de años de publicación de los libros.
✔ Año de publicación más frecuente.
✔ Diferencia en años entre el libro más antiguo y el más nuevo.
 */

function calcularEstadisticas() {
  // Obtenemos solo los años de publicación
  const anios = libros.map(libro => libro.anio);

  // Promedio de años
  const sumaAnios = anios.reduce((acc, anio) => acc + anio, 0);
  const promedio = Math.round(sumaAnios / anios.length);

  // Año más frecuente
  const frecuencia = {};
  anios.forEach(anio => {
    frecuencia[anio] = (frecuencia[anio] || 0) + 1;
  });

  let anioMasFrecuente = null;
  let maxFrecuencia = 0;

  for (let anio in frecuencia) {
    if (frecuencia[anio] > maxFrecuencia) {
      maxFrecuencia = frecuencia[anio];
      anioMasFrecuente = anio;
    }
  }

  // Año más antiguo y más nuevo
  const anioMin = Math.min(...anios);
  const anioMax = Math.max(...anios);

  const diferencia = anioMax - anioMin;

  console.log("ESTADÍSTICAS DE LIBROS");
  console.log("Promedio de años:", promedio);
  console.log("Año más frecuente:", anioMasFrecuente);
  console.log("Diferencia entre más antiguo y más nuevo:", diferencia);

  return {
    promedio,
    anioMasFrecuente,
    diferencia
  };
}

//8. Manejo de Cadenas
/*
a) Crear una función normalizarDatos() que utilice métodos de strings para:
✔ Convertir todos los títulos a mayúsculas.
✔ Eliminar espacios en blanco al inicio y fi nal de los nombres de autores.
✔ Formatear los emails de los usuarios a minúsculas.
*/

function normalizarDatos() {

  // Normalizamos los libros
  libros.forEach(libro => {
    // Convertimos el título a mayúsculas
    libro.titulo = libro.titulo.toUpperCase();

    // Eliminamos espacios extra en el autor
    libro.autor = libro.autor.trim();
  });

  // Normalizamos los usuarios
  usuarios.forEach(usuario => {
    // Convertimos el email a minúsculas
    usuario.email = usuario.email.toLowerCase();
  });

  console.log(" Datos normalizados correctamente");
}


//9. INTERFAZ DE USUARIO POR CONSOLA

/*
a) Implementar una función menuPrincipal() que muestre un menú de opciones 
al usuario y permita interactuar con el sistema utilizando prompt().
b) El menú debe incluir opciones para todas las funcionalidades anteriores 
utilizar estructuras de control (if, switch, ciclos) para manejar la lógica.
*/

function menuPrincipal() {
  let opcion = -1; // Inicializamos con un valor distinto de 0

  // Ciclo que mantiene el menú activo
  while (opcion !== 0) {

    console.log("SISTEMA DE GESTIÓN DE BIBLIOTECA");
    console.log("1 - Agregar libro");
    console.log("2 - Buscar libro");
    console.log("3 - Ordenar libros");
    console.log("4 - Borrar libro");
    console.log("5 - Registrar usuario");
    console.log("6 - Mostrar todos los usuarios");
    console.log("7 - Buscar usuario por email");
    console.log("8 - Borrar usuario");
    console.log("9 - Prestar libro");
    console.log("10 - Devolver libro");
    console.log("11 - Generar reporte de libros");
    console.log("12 - Libros con más de una palabra en el título");
    console.log("13 - Calcular estadísticas");
    console.log("14 - Normalizar datos");
    console.log("0 - Salir");

    // Leemos la opción del usuario
    opcion = Number(prompt("Seleccione una opción: "));

    // Estructura de control switch
    switch (opcion) {

      case 1:
        agregarLibro(
          Number(prompt("ID: ")),
          prompt("Título: "),
          prompt("Autor: "),
          Number(prompt("Año: ")),
          prompt("Género: ")
        );
        console.log("Libro agregado");
        break;

      case 2:
        console.log(
          buscarLibro(
            prompt("Buscar por (titulo / autor / genero): "),
            prompt("Valor a buscar: ")
          )
        );
        break;

      case 3:
        ordenarLibros(prompt("Ordenar por (titulo / anio): "));
        console.log("Libros ordenados (ver consola)");
        break;

      case 4:
        borrarLibro(Number(prompt("ID del libro a borrar: ")));
        console.log("Libro eliminado");
        break;

      case 5:
        registrarUsuario(
          prompt("Nombre del usuario: "),
          prompt("Email del usuario: ")
        );
        console.log("Usuario registrado");
        break;

      case 6:
        console.log("Usuarios:");
        console.log(mostrarTodosLosUsuarios());
        break;

      case 7:
        console.log(
          buscarUsuario(prompt("Email del usuario: "))
        );
        break;

      case 8:
        borrarUsuario(
          prompt("Nombre del usuario: "),
          prompt("Email del usuario: ")
        );
        console.log(" Usuario eliminado");
        break;

      case 9:
        prestarLibro(
          Number(prompt("ID del libro: ")),
          Number(prompt("ID del usuario: "))
        );
        console.log(" Libro prestado");
        break;

      case 10:
        devolverLibro(
          Number(prompt("ID del libro: ")),
          Number(prompt("ID del usuario: "))
        );
        console.log(" Libro devuelto");
        break;

      case 11:
        console.log("REPORTE:");
        console.log(generarReporteLibros());
        break;

      case 12:
        librosConPalabrasEnTitulo();
        break;

      case 13:
        calcularEstadisticas();
        break;

      case 14:
        normalizarDatos();
        break;

      case 0:
        console.log("Saliendo del sistema...");
        break;

      default:
        console.log("Opción inválida");
        break;
    }
  }
}


//Iniciar el programa
menuPrincipal();