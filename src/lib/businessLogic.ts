import type { Materia, ProgresoMateria, IntentoNota } from "./types";
import { materiasObligatorias, poolOptativas } from "../data/materias";

export function getMateriaProgreso(codigo: string, progresoGlobal: ProgresoMateria[]): ProgresoMateria | undefined {
  return progresoGlobal.find((p) => p.codigo === codigo);
}

export function estaCursada(codigo: string, progresoGlobal: ProgresoMateria[]): boolean {
  const p = getMateriaProgreso(codigo, progresoGlobal);
  if (!p) return false;
  return p.estado === "cursada_pendiente_final" || p.estado === "aprobada";
}

export function estaAprobada(codigo: string, progresoGlobal: ProgresoMateria[]): boolean {
  const p = getMateriaProgreso(codigo, progresoGlobal);
  if (!p) return false;
  return p.estado === "aprobada";
}

export function cumpleReglaOptativas(progresoGlobal: ProgresoMateria[]): boolean {
  const aprobadas = progresoGlobal.filter((p) => p.estado === "aprobada").length;
  const cursadasOAprobadas = progresoGlobal.filter(
    (p) => p.estado === "cursada_pendiente_final" || p.estado === "aprobada"
  ).length;
  return aprobadas >= 15 || cursadasOAprobadas >= 18;
}

export function cumpleReglaTesis(progresoGlobal: ProgresoMateria[]): boolean {
  const requeridas = ["5534", "5561", "5704", "7552", "7810", "7820", "7925", "5696", "I0024"];
  return requeridas.every((req) => estaAprobada(req, progresoGlobal));
}

export function materiaHabilitadaParaCursar(materia: Materia, progresoGlobal: ProgresoMateria[]): boolean {
  // Regla de optativas general
  if (materia.tipo === "electiva" && !cumpleReglaOptativas(progresoGlobal)) {
    return false;
  }
  
  // Regla especial de tesis
  // La tesis no tiene requisitos para cursar según la especificación, solo para rendir, 
  // pero por las dudas verificamos si hay correlativas de cursar explícitas
  for (const corr of materia.correlativas.cursar) {
    if (corr.condicion === "cursada" && !estaCursada(corr.codigo, progresoGlobal)) return false;
    if (corr.condicion === "aprobada" && !estaAprobada(corr.codigo, progresoGlobal)) return false;
  }
  
  return true;
}

export function materiaHabilitadaParaRendir(materia: Materia, progresoGlobal: ProgresoMateria[]): boolean {
  // Debe estar cursada si no es libre (asumimos que hay que regularizarla o aprobarla directo, 
  // pero para rendir el final al menos tiene que tenerla en estado "cursada_pendiente_final")
  // Excepción: las materias pueden rendirse libres, pero no modelemos "libre" a menos que lo pida. 
  // Sin embargo, si su estado no es al menos cursada_pendiente_final, teóricamente no puede "rendir",
  // a menos que sea un "requisito" o promoción directa. En esta app, la habilitación para rendir 
  // la controlan las correlativas "para rendir".
  
  if (materia.tipo === "tesis" && !cumpleReglaTesis(progresoGlobal)) {
    return false;
  }
  if (materia.tipo === "electiva" && !cumpleReglaOptativas(progresoGlobal)) {
    return false;
  }
  
  for (const corr of materia.correlativas.rendir) {
    if (corr.condicion === "cursada" && !estaCursada(corr.codigo, progresoGlobal)) return false;
    if (corr.condicion === "aprobada" && !estaAprobada(corr.codigo, progresoGlobal)) return false;
  }
  
  return true;
}

export function calcularPromedios(progresoGlobal: ProgresoMateria[]): { general: number; sinAplazos: number } {
  let sumaGeneral = 0;
  let cantGeneral = 0;
  
  let sumaSinAplazos = 0;
  let cantSinAplazos = 0;

  progresoGlobal.forEach((progreso) => {
    progreso.historial.forEach((intento) => {
      // Los promedios numéricos solo aplican a 'examen' y 'promocion', que tengan nota numérica.
      // La nota "AP" no entra en el promedio (es un texto).
      if ((intento.tipo === "examen" || intento.tipo === "promocion") && typeof intento.nota === "number") {
        sumaGeneral += intento.nota;
        cantGeneral++;
        
        if (intento.resultado === "aprobado") {
          sumaSinAplazos += intento.nota;
          cantSinAplazos++;
        }
      }
    });
  });

  return {
    general: cantGeneral > 0 ? sumaGeneral / cantGeneral : 0,
    sinAplazos: cantSinAplazos > 0 ? sumaSinAplazos / cantSinAplazos : 0
  };
}

export function calcularAvance(progresoGlobal: ProgresoMateria[]) {
  // Materias requeridas son 28 (26 obligatorias incluida tesis + 2 optativas G0037 y G0038)
  const materiasRequeridas = 28;
  const requisitosRequeridos = 1; // I0024

  let materiasAprobadasCount = 0;
  let requisitosAprobadosCount = 0;
  let optativasAprobadasCount = 0;
  
  const allObligatoriasCodigos = materiasObligatorias.map(m => m.codigo);
  
  progresoGlobal.forEach(p => {
    if (p.estado === "aprobada") {
      if (p.codigo === "I0024") {
        requisitosAprobadosCount++;
      } else if (allObligatoriasCodigos.includes(p.codigo)) {
        materiasAprobadasCount++;
      } else {
        // Es electiva
        // Solo contamos hasta 2 optativas para el cálculo principal
        if (optativasAprobadasCount < 2) {
          optativasAprobadasCount++;
          materiasAprobadasCount++; // Suma al total de materias
        }
      }
    }
  });

  return {
    aprobadas: materiasAprobadasCount,
    requeridas: materiasRequeridas,
    porcentaje: materiasRequeridas > 0 ? (materiasAprobadasCount / materiasRequeridas) * 100 : 0,
    faltan: materiasRequeridas - materiasAprobadasCount,
    requisitosAprobados: requisitosAprobadosCount,
    requisitosRequeridos,
    optativasAprobadas: optativasAprobadasCount,
    optativasRequeridas: 2
  };
}
