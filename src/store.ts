import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ProgresoMateria, IntentoNota, EstadoMateria } from './lib/types';
import { estadoSemilla } from './data/materias';

interface AppState {
  progresoGlobal: ProgresoMateria[];
  optativasSeleccionadas: string[]; // ids de las optativas
  setEstadoMateria: (codigo: string, estado: EstadoMateria, notaFinal?: number | "AP" | "N/A", tipoAprobacion?: "examen" | "promocion", fechaAprobacion?: string) => void;
  agregarIntento: (codigo: string, intento: IntentoNota) => void;
  eliminarIntento: (codigo: string, index: number) => void;
  setOptativas: (codigos: string[]) => void;
  resetToSemilla: () => void;
}

// Helper para convertir estadoSemilla a ProgresoMateria[]
function getInitialProgreso(): ProgresoMateria[] {
  const progreso: Record<string, ProgresoMateria> = {};
  
  const ensureProgreso = (codigo: string) => {
    if (!progreso[codigo]) {
      progreso[codigo] = { codigo, estado: 'pendiente', historial: [] };
    }
    return progreso[codigo];
  };

  // aprobadas
  estadoSemilla.materiasAprobadas.forEach(m => {
    const p = ensureProgreso(m.codigo);
    p.estado = 'aprobada';
    p.notaFinal = m.notaFinal;
    p.tipoAprobacion = m.tipoAprobacion;
    p.fechaAprobacion = m.fechaAprobacion;
  });

  // requisitos
  estadoSemilla.requisitosAprobados.forEach(r => {
    const p = ensureProgreso(r.codigo);
    p.estado = 'aprobada';
    p.notaFinal = r.notaFinal;
    p.fechaAprobacion = r.fechaAprobacion;
  });

  // cursadaPendienteFinal
  estadoSemilla.materiasCursadaPendienteFinal.forEach(m => {
    const p = ensureProgreso(m.codigo);
    p.estado = 'cursada_pendiente_final';
  });

  // cursadaDesaprobada
  estadoSemilla.materiasCursadaDesaprobada.forEach(m => {
    const p = ensureProgreso(m.codigo);
    p.estado = 'cursada_desaprobada';
  });

  // historial
  estadoSemilla.historialCompleto.forEach(h => {
    const p = ensureProgreso(h.codigo);
    p.historial.push({
      tipo: h.tipo,
      resultado: h.resultado,
      nota: h.nota,
      fecha: h.fecha,
      comentario: h.comentario
    });
  });

  return Object.values(progreso);
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      progresoGlobal: getInitialProgreso(),
      optativasSeleccionadas: [],
      
      setEstadoMateria: (codigo, estado, notaFinal, tipoAprobacion, fechaAprobacion) => set((state) => {
        const index = state.progresoGlobal.findIndex(p => p.codigo === codigo);
        if (index >= 0) {
          const newProgreso = [...state.progresoGlobal];
          newProgreso[index] = { 
            ...newProgreso[index], 
            estado, 
            notaFinal: notaFinal !== undefined ? notaFinal : newProgreso[index].notaFinal,
            tipoAprobacion: tipoAprobacion !== undefined ? tipoAprobacion : newProgreso[index].tipoAprobacion,
            fechaAprobacion: fechaAprobacion !== undefined ? fechaAprobacion : newProgreso[index].fechaAprobacion,
          };
          return { progresoGlobal: newProgreso };
        } else {
          return {
            progresoGlobal: [...state.progresoGlobal, { codigo, estado, notaFinal, tipoAprobacion, fechaAprobacion, historial: [] }]
          };
        }
      }),

      agregarIntento: (codigo, intento) => set((state) => {
        const index = state.progresoGlobal.findIndex(p => p.codigo === codigo);
        if (index >= 0) {
          const newProgreso = [...state.progresoGlobal];
          newProgreso[index].historial = [...newProgreso[index].historial, intento];
          return { progresoGlobal: newProgreso };
        } else {
          return {
            progresoGlobal: [...state.progresoGlobal, { codigo, estado: 'pendiente', historial: [intento] }]
          };
        }
      }),
      
      eliminarIntento: (codigo, intentoIndex) => set((state) => {
        const index = state.progresoGlobal.findIndex(p => p.codigo === codigo);
        if (index >= 0) {
          const newProgreso = [...state.progresoGlobal];
          const newHistorial = [...newProgreso[index].historial];
          newHistorial.splice(intentoIndex, 1);
          newProgreso[index].historial = newHistorial;
          return { progresoGlobal: newProgreso };
        }
        return state;
      }),

      setOptativas: (codigos) => set({ optativasSeleccionadas: codigos }),
      
      resetToSemilla: () => set({ progresoGlobal: getInitialProgreso(), optativasSeleccionadas: [] })
    }),
    {
      name: 'cs-degree-tracker-storage',
    }
  )
);
