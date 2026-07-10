import { describe, it, expect } from 'vitest';
import { calcularPromedios, calcularAvance } from './businessLogic';
import type { ProgresoMateria } from './types';
import { estadoSemilla } from '../data/materias';

function getInitialProgresoTest(): ProgresoMateria[] {
  const progreso: Record<string, ProgresoMateria> = {};
  const ensureProgreso = (codigo: string) => {
    if (!progreso[codigo]) {
      progreso[codigo] = { codigo, estado: 'pendiente', historial: [] };
    }
    return progreso[codigo];
  };

  estadoSemilla.materiasAprobadas.forEach(m => {
    const p = ensureProgreso(m.codigo);
    p.estado = 'aprobada';
    p.notaFinal = m.notaFinal;
  });

  estadoSemilla.requisitosAprobados.forEach(r => {
    const p = ensureProgreso(r.codigo);
    p.estado = 'aprobada';
    p.notaFinal = r.notaFinal;
  });

  estadoSemilla.materiasCursadaPendienteFinal.forEach(m => {
    const p = ensureProgreso(m.codigo);
    p.estado = 'cursada_pendiente_final';
  });

  estadoSemilla.materiasCursadaDesaprobada.forEach(m => {
    const p = ensureProgreso(m.codigo);
    p.estado = 'cursada_desaprobada';
  });

  estadoSemilla.historialCompleto.forEach(h => {
    const p = ensureProgreso(h.codigo);
    p.historial.push(h as any);
  });

  return Object.values(progreso);
}

describe('businessLogic', () => {
  const progresoGlobal = getInitialProgresoTest();

  it('calcula los promedios correctamente según el caso de prueba', () => {
    const promedios = calcularPromedios(progresoGlobal);
    
    expect(promedios.general).toBeCloseTo(5.50, 2);
    expect(promedios.sinAplazos).toBeCloseTo(6.45, 2);
  });

  it('calcula el avance correctamente según el caso de prueba', () => {
    const avance = calcularAvance(progresoGlobal);
    
    expect(avance.aprobadas).toBe(11);
    expect(avance.requeridas).toBe(28);
    expect(avance.porcentaje).toBeCloseTo(39.29, 2);
    expect(avance.requisitosAprobados).toBe(1);
    expect(avance.optativasAprobadas).toBe(0);
  });
});
