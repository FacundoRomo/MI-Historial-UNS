import type { Materia, SemillaData } from "../lib/types";

export const materiasObligatorias: Materia[] = [
  { codigo: "5912", nombre: "Elementos de Álgebra y de Geometría", anio: 1, cuatrimestre: 1, horas: 128, tipo: "obligatoria", correlativas: { cursar: [], rendir: [] } },
  { codigo: "5793", nombre: "Resolución de Problemas y Algoritmos", anio: 1, cuatrimestre: 1, horas: null, tipo: "obligatoria", correlativas: { cursar: [], rendir: [] } },

  { codigo: "5551", nombre: "Análisis Matemático I", anio: 1, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: { cursar: [], rendir: [] } },
  { codigo: "7713", nombre: "Introducción a la Programación Orientada a Objetos", anio: 1, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5793", condicion: "cursada" }, { codigo: "5912", condicion: "cursada" } ],
    rendir: [ { codigo: "5793", condicion: "aprobada" }, { codigo: "5912", condicion: "aprobada" } ]
  } },
  { codigo: "7791", nombre: "Lenguajes Formales y Autómatas", anio: 1, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5793", condicion: "cursada" }, { codigo: "5912", condicion: "cursada" } ],
    rendir: [ { codigo: "5793", condicion: "aprobada" }, { codigo: "5912", condicion: "aprobada" } ]
  } },

  { codigo: "7655", nombre: "Estructuras de Datos", anio: 2, cuatrimestre: 1, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5551", condicion: "cursada" }, { codigo: "5793", condicion: "aprobada" }, { codigo: "7713", condicion: "cursada" } ],
    rendir: [ { codigo: "5551", condicion: "aprobada" }, { codigo: "5793", condicion: "aprobada" }, { codigo: "7713", condicion: "aprobada" } ]
  } },
  { codigo: "7949", nombre: "Teoría de la Computabilidad", anio: 2, cuatrimestre: 1, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5912", condicion: "aprobada" }, { codigo: "7713", condicion: "cursada" }, { codigo: "7791", condicion: "cursada" } ],
    rendir: [ { codigo: "5912", condicion: "aprobada" }, { codigo: "7713", condicion: "aprobada" }, { codigo: "7791", condicion: "aprobada" } ]
  } },

  { codigo: "5552", nombre: "Análisis Matemático II", anio: 2, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5551", condicion: "aprobada" } ],
    rendir: [ { codigo: "5551", condicion: "aprobada" } ]
  } },
  { codigo: "5744", nombre: "Organización de Computadoras", anio: 2, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "7655", condicion: "cursada" }, { codigo: "7713", condicion: "aprobada" }, { codigo: "7791", condicion: "cursada" } ],
    rendir: [ { codigo: "7655", condicion: "aprobada" }, { codigo: "7713", condicion: "aprobada" }, { codigo: "7791", condicion: "aprobada" } ]
  } },
  { codigo: "7951", nombre: "Tecnología de Programación", anio: 2, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "7655", condicion: "cursada" }, { codigo: "7713", condicion: "aprobada" } ],
    rendir: [ { codigo: "7655", condicion: "aprobada" }, { codigo: "7713", condicion: "aprobada" } ]
  } },

  { codigo: "5534", nombre: "Análisis y Diseño de Sistemas", anio: 3, cuatrimestre: 1, horas: null, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "7655", condicion: "aprobada" }, { codigo: "7951", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "7655", condicion: "aprobada" }, { codigo: "7951", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "5561", nombre: "Arquitectura de Computadoras", anio: 3, cuatrimestre: 1, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5744", condicion: "cursada" }, { codigo: "7791", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5744", condicion: "aprobada" }, { codigo: "7791", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "5704", nombre: "Lógica para Ciencias de la Computación", anio: 3, cuatrimestre: 1, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "7949", condicion: "aprobada" }, { codigo: "7951", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "7949", condicion: "aprobada" }, { codigo: "7951", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },

  { codigo: "7552", nombre: "Bases de Datos", anio: 3, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5534", condicion: "cursada" }, { codigo: "5704", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5534", condicion: "aprobada" }, { codigo: "5704", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "7810", nombre: "Métodos de Computación Científica", anio: 3, cuatrimestre: 2, horas: 64, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5552", condicion: "cursada" }, { codigo: "7655", condicion: "aprobada" }, { codigo: "7791", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5552", condicion: "aprobada" }, { codigo: "7655", condicion: "aprobada" }, { codigo: "7791", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "7820", nombre: "Modelos Estadísticos para Ciencias de la Computación", anio: 3, cuatrimestre: 2, horas: 64, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5551", condicion: "aprobada" }, { codigo: "5793", condicion: "aprobada" }, { codigo: "7791", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5551", condicion: "aprobada" }, { codigo: "5793", condicion: "aprobada" }, { codigo: "7791", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "7925", nombre: "Sistemas Operativos y Distribuidos", anio: 3, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5561", condicion: "cursada" }, { codigo: "5744", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5561", condicion: "aprobada" }, { codigo: "5744", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },

  { codigo: "5587", nombre: "Diseño y Desarrollo de Software", anio: 4, cuatrimestre: 1, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5534", condicion: "aprobada" }, { codigo: "7552", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5534", condicion: "aprobada" }, { codigo: "7552", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "5696", nombre: "Lenguajes de Programación", anio: 4, cuatrimestre: 1, horas: null, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5704", condicion: "aprobada" }, { codigo: "7552", condicion: "cursada" }, { codigo: "7925", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5704", condicion: "aprobada" }, { codigo: "7552", condicion: "aprobada" }, { codigo: "7925", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "7903", nombre: "Redes de Computadoras", anio: 4, cuatrimestre: 1, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "7925", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "7925", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },

  { codigo: "7502", nombre: "Administración de Proyectos de Software", anio: 4, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5587", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5587", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "5576", nombre: "Compiladores e Intérpretes", anio: 4, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5696", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5696", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "5684", nombre: "Inteligencia Artificial", anio: 4, cuatrimestre: 2, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5704", condicion: "aprobada" }, { codigo: "7552", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5704", condicion: "aprobada" }, { codigo: "7552", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },

  { codigo: "5523", nombre: "Algoritmos y Complejidad", anio: 5, cuatrimestre: 1, horas: 128, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5704", condicion: "cursada" }, { codigo: "7810", condicion: "cursada" }, { codigo: "7951", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5704", condicion: "aprobada" }, { codigo: "7810", condicion: "aprobada" }, { codigo: "7951", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },
  { codigo: "7680", nombre: "Ingeniería de Aplicaciones de Web", anio: 5, cuatrimestre: 1, horas: null, tipo: "obligatoria", correlativas: {
    cursar: [ { codigo: "5587", condicion: "cursada" }, { codigo: "7552", condicion: "aprobada" }, { codigo: "7903", condicion: "cursada" }, { codigo: "I0024", condicion: "aprobada" } ],
    rendir: [ { codigo: "5587", condicion: "aprobada" }, { codigo: "7552", condicion: "aprobada" }, { codigo: "7903", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ]
  } },

  { codigo: "5979", nombre: "Tesis de Licenciatura", anio: 5, cuatrimestre: 2, horas: null, tipo: "tesis", correlativas: { cursar: [], rendir: [ { codigo: "5696", condicion: "aprobada" }, { codigo: "I0024", condicion: "aprobada" } ] },
    reglaEspecial: "Para aprobarla hace falta tener aprobadas TODAS las materias de tercer año: 5534, 5561, 5704, 7552, 7810, 7820, 7925. No hay requisito documentado para inscribirse a cursarla." },

  { codigo: "I0024", nombre: "Idioma (requisito) — se cumple con 5596", anio: null, cuatrimestre: null, horas: null, tipo: "requisito", correlativas: { cursar: [], rendir: [] }, reglaEspecial: "Se aprueba rindiendo 5596 - Examen de Suficiencia de Idioma: Inglés." }
];

export const poolOptativas: Materia[] = [
  { codigo: "2116", nombre: "Economía de la Empresa ISS", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "5515", nombre: "Álgebra de Boole", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"5912",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5912",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "5559", nombre: "Arquitecturas Modernas", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"5561",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5561",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7534", nombre: "Auditoría de Sistemas", tipo: "electiva", anio: null, cuatrimestre: null, horas: 64, correlativas: { cursar: [{codigo:"7552",condicion:"aprobada"},{codigo:"7925",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7552",condicion:"aprobada"},{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7538", nombre: "Simulación de Eventos Discretos", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7539", nombre: "Optimización y Planeamiento mediante Inteligencia Artificial", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7541", nombre: "Diseño de Visualizaciones", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7655",condicion:"aprobada"},{codigo:"7820",condicion:"aprobada"}], rendir: [{codigo:"7655",condicion:"aprobada"},{codigo:"7820",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7542", nombre: "Administración de Sistemas y Gestión de Infraestructura IT", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7903",condicion:"cursada"},{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7903",condicion:"aprobada"},{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7565", nombre: "Fundamentos del Entretenimiento Digital", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [], rendir: [] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7598", nombre: "Comunicación e Interacción en Redes Sociales", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7626", nombre: "Desarrollo de Aplicaciones Móviles Sensibles al Contexto", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"5596",condicion:"aprobada"},{codigo:"7925",condicion:"cursada"},{codigo:"7951",condicion:"aprobada"}], rendir: [{codigo:"5596",condicion:"aprobada"},{codigo:"7925",condicion:"aprobada"},{codigo:"7951",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas", verificar: true },
  { codigo: "7627", nombre: "Desarrollo de Aplicaciones Empresariales", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7552",condicion:"cursada"},{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7552",condicion:"aprobada"},{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7629", nombre: "Data Mining y Aprendizaje Automatizado", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7552",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7552",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7631", nombre: "Desarrollo Ágil de Software", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"5587",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5587",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas", verificar: true },
  { codigo: "7661", nombre: "Fundamentos de la Web Semántica", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7552",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7552",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7663", nombre: "Fundamentos y Aplicaciones de Argumentación", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"5704",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5704",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7676", nombre: "Herramientas de la Ingeniería de Software", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7682", nombre: "Ingeniería de la Seguridad en la Gestión de Calidad del Software", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"5587",condicion:"cursada"},{codigo:"7502",condicion:"aprobada"}], rendir: [{codigo:"5587",condicion:"cursada"},{codigo:"7502",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas", verificar: true },
  { codigo: "7699", nombre: "Inteligencia Artificial para Juegos", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7702", nombre: "Interfaces e Interacciones Humano Computadora", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7703", nombre: "Interacción Humano-Computadora", tipo: "electiva", anio: null, cuatrimestre: null, horas: 64, correlativas: { cursar: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7705", nombre: "Internet de las Cosas. Sensores, Redes y Análisis Visual", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7903",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7903",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7706", nombre: "Internet de Todo. Sensores, Redes y Análisis Visual", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7903",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7903",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7737", nombre: "Introducción a la Computación Gráfica", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"5552",condicion:"aprobada"},{codigo:"5561",condicion:"cursada"},{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5552",condicion:"aprobada"},{codigo:"5561",condicion:"cursada"},{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas", verificar: true },
  { codigo: "7812", nombre: "Métodos Formales en Ingeniería del Software", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"5704",condicion:"cursada"},{codigo:"7949",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5704",condicion:"aprobada"},{codigo:"7949",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7813", nombre: "Métodos Formales", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"5587",condicion:"cursada"},{codigo:"5696",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5587",condicion:"aprobada"},{codigo:"5696",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7815", nombre: "Minería de la Web", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7552",condicion:"cursada"},{codigo:"7713",condicion:"aprobada"},{codigo:"7791",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7552",condicion:"aprobada"},{codigo:"7713",condicion:"aprobada"},{codigo:"7791",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7816", nombre: "Minería de Texto y Aprendizaje Automático", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [], rendir: [] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7830", nombre: "Movilidad y Ubicuidad en Sistemas P2P", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7903",condicion:"aprobada"},{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7903",condicion:"aprobada"},{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7873", nombre: "Paradigmas de Inteligencia Computacional", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"5552",condicion:"cursada"},{codigo:"5912",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5552",condicion:"aprobada"},{codigo:"5912",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7883", nombre: "Procesamiento Inteligente de Flujos de Datos en la Web Social", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7552",condicion:"aprobada"}], rendir: [{codigo:"7552",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7885", nombre: "Práctica Profesional Supervisada", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7888", nombre: "Procesamiento y Análisis de Imágenes Digitales", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7810",condicion:"cursada"},{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7810",condicion:"aprobada"},{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7889", nombre: "Procesos de Desarrollo de Software", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"5534",condicion:"aprobada"},{codigo:"5587",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5534",condicion:"aprobada"},{codigo:"5587",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas", verificar: true },
  { codigo: "7901", nombre: "Seguridad en Sistemas", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7902", nombre: "Paradigmas de Programación Paralela", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7925",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7905", nombre: "Realidad Virtual, Aumentada y Mixta: Teoría y Aplicación Práctica", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7906", nombre: "Revisión de Creencias y Dinámica del Conocimiento", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [{codigo:"5684",condicion:"cursada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"5684",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7907", nombre: "Técnicas de Computación Evolutiva", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7655",condicion:"aprobada"},{codigo:"7949",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7655",condicion:"aprobada"},{codigo:"7949",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7921", nombre: "Sistemas Multiagentes y Aplicaciones", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [], rendir: [] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7952", nombre: "Técnicas Avanzadas de Minería de Texto y Aprendizaje Automático", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7958", nombre: "Testing de Software", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7951",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7967", nombre: "Tópicos Avanzados de Desarrollo Web", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "7994", nombre: "Visualización de Información", tipo: "electiva", anio: null, cuatrimestre: null, horas: 128, correlativas: { cursar: [{codigo:"7552",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}], rendir: [{codigo:"7552",condicion:"aprobada"},{codigo:"I0024",condicion:"aprobada"}] }, reglaEspecial: "15 aprobadas o 18 cursadas" },
  { codigo: "8013", nombre: "Optativa CO (electiva de convenio, código genérico)", tipo: "electiva", anio: null, cuatrimestre: null, horas: null, correlativas: { cursar: [], rendir: [] }, reglaEspecial: "Placeholder genérico de la fuente original — revisar con el sistema de alumnos qué materia real corresponde." }
];

export const estadoSemilla: SemillaData = {
  materiasAprobadas: [
    { codigo: "5793", notaFinal: 8, tipoAprobacion: "promocion", fechaAprobacion: "2021-07-16" },
    { codigo: "5912", notaFinal: 4, tipoAprobacion: "examen", fechaAprobacion: "2024-02-22" },
    { codigo: "5551", notaFinal: 6, tipoAprobacion: "examen", fechaAprobacion: "2025-04-15" },
    { codigo: "7713", notaFinal: 4, tipoAprobacion: "examen", fechaAprobacion: "2024-09-10" },
    { codigo: "7791", notaFinal: 6, tipoAprobacion: "promocion", fechaAprobacion: "2024-06-28" },
    { codigo: "7655", notaFinal: 7, tipoAprobacion: "examen", fechaAprobacion: "2024-12-09" },
    { codigo: "7949", notaFinal: 8, tipoAprobacion: "promocion", fechaAprobacion: "2024-11-29" },
    { codigo: "5744", notaFinal: 6, tipoAprobacion: "promocion", fechaAprobacion: "2025-07-18" },
    { codigo: "7951", notaFinal: 7, tipoAprobacion: "examen", fechaAprobacion: "2026-03-09" },
    { codigo: "7820", notaFinal: 6, tipoAprobacion: "promocion", fechaAprobacion: "2025-12-05" },
    { codigo: "5704", notaFinal: 9, tipoAprobacion: "promocion", fechaAprobacion: "2026-07-03" }
  ],
  requisitosAprobados: [
    { codigo: "I0024", cumplidoCon: "5596", notaFinal: "AP", fechaAprobacion: "2024-10-17" }
  ],
  materiasCursadaPendienteFinal: [
    { codigo: "5534", nota: "N/A", comentario: "Cursada aprobada, falta rendir el final." }
  ],
  materiasCursadaDesaprobada: [
    { codigo: "5552", fecha: "2025-12-05", comentario: "Perdió la cursada, hay que recursarla." }
  ],
  historialCompleto: [
    { codigo: "5793", tipo: "promocion", resultado: "aprobado", nota: 8, fecha: "2021-07-16" },
    { codigo: "5551", tipo: "cursada", resultado: "desaprobado", fecha: "2021-07-16" },
    { codigo: "5912", tipo: "cursada", resultado: "desaprobado", fecha: "2021-07-16" },
    { codigo: "5912", tipo: "cursada", resultado: "aprobado", fecha: "2023-12-01" },
    { codigo: "5551", tipo: "cursada", resultado: "aprobado", fecha: "2023-12-01" },
    { codigo: "5912", tipo: "examen", resultado: "desaprobado", nota: 2, fecha: "2023-12-27" },
    { codigo: "5912", tipo: "examen", resultado: "aprobado", nota: 4, fecha: "2024-02-22" },
    { codigo: "7791", tipo: "promocion", resultado: "aprobado", nota: 6, fecha: "2024-06-28" },
    { codigo: "7713", tipo: "cursada", resultado: "aprobado", fecha: "2024-06-28" },
    { codigo: "7713", tipo: "examen", resultado: "desaprobado", nota: 2, fecha: "2024-08-06" },
    { codigo: "7713", tipo: "examen", resultado: "aprobado", nota: 4, fecha: "2024-09-10" },
    { codigo: "5596", tipo: "examen", resultado: "aprobado", nota: "AP", fecha: "2024-10-17" },
    { codigo: "7655", tipo: "cursada", resultado: "aprobado", fecha: "2024-11-29" },
    { codigo: "7949", tipo: "promocion", resultado: "aprobado", nota: 8, fecha: "2024-11-29" },
    { codigo: "7655", tipo: "examen", resultado: "aprobado", nota: 7, fecha: "2024-12-09" },
    { codigo: "5551", tipo: "examen", resultado: "aprobado", nota: 6, fecha: "2025-04-15" },
    { codigo: "5744", tipo: "promocion", resultado: "aprobado", nota: 6, fecha: "2025-07-18" },
    { codigo: "7951", tipo: "cursada", resultado: "aprobado", fecha: "2025-07-18" },
    { codigo: "7951", tipo: "examen", resultado: "desaprobado", nota: 2, fecha: "2025-08-22" },
    { codigo: "7820", tipo: "promocion", resultado: "aprobado", nota: 6, fecha: "2025-12-05" },
    { codigo: "5552", tipo: "cursada", resultado: "desaprobado", fecha: "2025-12-05" },
    { codigo: "7951", tipo: "examen", resultado: "aprobado", nota: 7, fecha: "2026-03-09" },
    { codigo: "5704", tipo: "promocion", resultado: "aprobado", nota: 9, fecha: "2026-07-03" },
    { codigo: "5534", tipo: "cursada", resultado: "aprobado", fecha: null, comentario: "Fecha exacta no provista por el usuario." }
  ]
};
