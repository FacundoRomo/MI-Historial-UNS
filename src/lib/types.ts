export type EstadoMateria =
  | "pendiente"
  | "cursando"
  | "cursada_pendiente_final"
  | "cursada_desaprobada"
  | "aprobada";

export type CondicionCorrelativa = "cursada" | "aprobada";

export interface Correlativa {
  codigo: string;
  condicion: CondicionCorrelativa;
}

export interface Materia {
  codigo: string;
  nombre: string;
  anio: 1 | 2 | 3 | 4 | 5 | null;
  cuatrimestre: 1 | 2 | null;
  horas: number | null;
  tipo: "obligatoria" | "electiva" | "tesis" | "requisito";
  correlativas: {
    cursar: Correlativa[];
    rendir: Correlativa[];
  };
  reglaEspecial?: string;
  verificar?: boolean;
}

export interface IntentoNota {
  tipo: "cursada" | "examen" | "promocion";
  resultado: "aprobado" | "desaprobado";
  nota?: number | "AP";
  fecha: string | null; // ISO yyyy-mm-dd
  comentario?: string;
}

export interface ProgresoMateria {
  codigo: string;
  estado: EstadoMateria;
  notaFinal?: number | "AP" | "N/A";
  tipoAprobacion?: "examen" | "promocion";
  fechaAprobacion?: string;
  historial: IntentoNota[]; // todos los intentos
}

export interface SemillaData {
  materiasAprobadas: any[];
  requisitosAprobados: any[];
  materiasCursadaPendienteFinal: any[];
  materiasCursadaDesaprobada: any[];
  historialCompleto: any[];
}
