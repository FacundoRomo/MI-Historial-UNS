import React, { useState } from 'react';
import type { Materia, EstadoMateria } from '../lib/types';
import { useAppStore } from '../store';
import { materiaHabilitadaParaCursar, materiaHabilitadaParaRendir, getMateriaProgreso } from '../lib/businessLogic';
import { materiasObligatorias, poolOptativas } from '../data/materias';
import { Lock, Unlock, ChevronDown, ChevronRight, Edit2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { SubjectModal } from './SubjectModal';
import { cn } from '@/lib/utils';

interface SubjectCardProps {
  codigo: string;
  isSubnode?: boolean;
}

const allMaterias = [...materiasObligatorias, ...poolOptativas];

function getBadgeProps(estado: EstadoMateria) {
  switch (estado) {
    case 'aprobada': return { className: "bg-green-500 hover:bg-green-600 text-white", label: "Aprobada" };
    case 'cursada_pendiente_final': return { className: "bg-yellow-500 hover:bg-yellow-600 text-white", label: "Falta Final" };
    case 'cursando': return { className: "bg-orange-500 hover:bg-orange-600 text-white", label: "Cursando" };
    case 'cursada_desaprobada': return { className: "bg-red-500 hover:bg-red-600 text-white", label: "Recursar" };
    case 'pendiente': default: return { className: "bg-gray-400 hover:bg-gray-500 text-white", label: "Pendiente" };
  }
}

export function SubjectCard({ codigo, isSubnode = false }: SubjectCardProps) {
  const store = useAppStore();
  const materia = allMaterias.find(m => m.codigo === codigo);
  const [expanded, setExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!materia) return null;

  const progreso = getMateriaProgreso(codigo, store.progresoGlobal);
  const estado = progreso?.estado || "pendiente";
  
  const habilitadaCursar = materiaHabilitadaParaCursar(materia, store.progresoGlobal);
  const habilitadaRendir = materiaHabilitadaParaRendir(materia, store.progresoGlobal);
  const isLocked = !habilitadaCursar;

  const badgeConfig = getBadgeProps(estado);
  const hasCorrelativas = materia.correlativas.cursar.length > 0 || materia.correlativas.rendir.length > 0;

  return (
    <div className={cn("flex flex-col border rounded-lg bg-card text-card-foreground shadow-sm transition-all", isSubnode ? "ml-6 mt-2 text-sm border-l-4" : "mb-3", isLocked ? "opacity-75" : "")}>
      <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-accent/50" onClick={() => hasCorrelativas && setExpanded(!expanded)}>
        <div className="flex items-center gap-3">
          {hasCorrelativas ? (expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />) : <div className="w-[18px]" />}
          <div className="flex items-center gap-2">
            {isLocked ? <Lock size={16} className="text-muted-foreground" /> : <Unlock size={16} className="text-muted-foreground" />}
            <span className="font-semibold">{materia.codigo} - {materia.nombre}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge className={badgeConfig.className}>{badgeConfig.label}</Badge>
          <button 
            onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}
            className="p-1.5 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted"
          >
            <Edit2 size={16} />
          </button>
        </div>
      </div>

      {expanded && hasCorrelativas && (
        <div className="p-4 pt-0 bg-muted/30 border-t">
          {materia.correlativas.cursar.length > 0 && (
            <div className="mb-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase">Para Cursar:</span>
              <div className="mt-1">
                {materia.correlativas.cursar.map(corr => (
                  <SubjectCard key={`cursar-${corr.codigo}`} codigo={corr.codigo} isSubnode />
                ))}
              </div>
            </div>
          )}
          {materia.correlativas.rendir.length > 0 && (
            <div>
              <span className="text-xs font-semibold text-muted-foreground uppercase">Para Rendir:</span>
              <div className="mt-1">
                {materia.correlativas.rendir.map(corr => (
                  <SubjectCard key={`rendir-${corr.codigo}`} codigo={corr.codigo} isSubnode />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {isModalOpen && <SubjectModal materia={materia} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
