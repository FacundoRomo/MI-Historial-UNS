import React, { useMemo, useState } from 'react';
import { materiasObligatorias, poolOptativas } from '../data/materias';
import { useAppStore } from '../store';
import { getMateriaProgreso, materiaHabilitadaParaCursar } from '../lib/businessLogic';
import type { EstadoMateria, Materia } from '../lib/types';
import { Lock, Unlock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { SubjectModal } from './SubjectModal';

function SubjectCardNode({ 
  materia, 
  estado, 
  isLocked, 
  highlightState, 
  onClick, 
  onMouseEnter, 
  onMouseLeave 
}: { 
  materia: Materia;
  estado: EstadoMateria;
  isLocked: boolean;
  highlightState: 'none' | 'hovered' | 'prereq' | 'dependent' | 'dimmed';
  onClick: (m: Materia) => void;
  onMouseEnter: (codigo: string) => void;
  onMouseLeave: () => void;
}) {
  const getStyleProps = () => {
    if (isLocked) {
      return {
        borderClass: "border-[#30363D]",
        bgClass: "bg-[#0D1117]",
        textClass: "text-[#8B949E]",
        badge: { className: "bg-[#21262D] text-[#8B949E] border-[#30363D]", label: "// LOCKED" }
      };
    }
    switch (estado) {
      case 'aprobada': 
        return { 
          borderClass: "border-[#2EA043]", bgClass: "bg-[#161B22]", textClass: "text-[#7CE38B]",
          badge: { className: "bg-[#2EA043]/10 text-[#7CE38B] border-[#2EA043]/30", label: `"APROBADA"` }
        };
      case 'cursada_pendiente_final': 
        return { 
          borderClass: "border-[#D2A8FF]/50", bgClass: "bg-[#161B22]", textClass: "text-[#D2A8FF]",
          badge: { className: "bg-[#D2A8FF]/10 text-[#D2A8FF] border-[#D2A8FF]/30", label: "type FaltaFinal" }
        };
      case 'cursando': 
        return { 
          borderClass: "border-[#79C0FF]/50", bgClass: "bg-[#161B22]", textClass: "text-[#79C0FF]",
          badge: { className: "bg-[#79C0FF]/10 text-[#79C0FF] border-[#79C0FF]/30", label: "let cursando" }
        };
      case 'cursada_desaprobada': 
        return { 
          borderClass: "border-[#FFA198]/50", bgClass: "bg-[#161B22]", textClass: "text-[#FFA198]",
          badge: { className: "bg-[#FFA198]/10 text-[#FFA198] border-[#FFA198]/30", label: "throw Error()" }
        };
      case 'pendiente': default: 
        return { 
          borderClass: "border-[#30363D]", bgClass: "bg-[#161B22]", textClass: "text-[#C9D1D9]",
          badge: { className: "bg-[#21262D] text-[#8B949E] border-[#30363D]", label: "TODO()" }
        };
    }
  };

  const styleConfig = getStyleProps();

  // Lógica de iluminación basada en highlightState
  let highlightClasses = "";
  if (highlightState === 'dimmed') {
    highlightClasses = "opacity-20 scale-95 grayscale";
  } else if (highlightState === 'hovered') {
    highlightClasses = "scale-105 z-20 shadow-[0_0_25px_rgba(255,255,255,0.1)] border-white/50";
  } else if (highlightState === 'prereq') {
    // Brillo naranja/amarillo para prerrequisitos
    highlightClasses = "scale-105 z-10 shadow-[0_0_15px_rgba(210,168,255,0.2)] border-[#D2A8FF]";
  } else if (highlightState === 'dependent') {
    // Brillo celeste para materias desbloqueadas
    highlightClasses = "scale-105 z-10 shadow-[0_0_15px_rgba(121,192,255,0.2)] border-[#79C0FF]";
  } else if (!isLocked) {
    highlightClasses = "hover:border-[#8B949E] hover:scale-105";
  } else {
    highlightClasses = "opacity-80";
  }

  return (
    <div 
      onMouseEnter={() => onMouseEnter(materia.codigo)}
      onMouseLeave={onMouseLeave}
      onClick={() => onClick(materia)}
      className={cn(
        "flex flex-col p-4 cursor-pointer rounded-sm transition-all duration-300 relative border font-sans w-full",
        styleConfig.borderClass,
        styleConfig.bgClass,
        highlightClasses
      )}
    >
      <div className="flex justify-between items-start mb-3 gap-2">
        <div className="flex items-center gap-2 font-mono">
          {isLocked ? 
            <Lock size={14} className="text-[#8B949E] shrink-0" /> : 
            <Unlock size={14} className={cn("shrink-0", styleConfig.textClass)} />
          }
          <span className={cn("font-bold text-[13px] sm:text-[14px] tracking-wide leading-tight text-left", styleConfig.textClass)}>
            {materia.codigo}
          </span>
        </div>
        <Badge variant="outline" className={cn("font-mono text-[9px] sm:text-[10px] px-1.5 py-0 h-5 font-medium tracking-wider normal-case shrink-0", styleConfig.badge.className)}>
          {styleConfig.badge.label}
        </Badge>
      </div>
      <span className={cn("text-xs sm:text-sm text-left leading-relaxed font-medium", isLocked ? "text-[#8B949E]" : "text-[#C9D1D9]")}>
        {materia.nombre}
      </span>
    </div>
  );
}

export function KanbanView() {
  const store = useAppStore();
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(null);
  const [hoveredSubject, setHoveredSubject] = useState<string | null>(null);

  const activeMaterias = useMemo(() => {
    const opts = store.optativasSeleccionadas
      .map(id => poolOptativas.find(m => m.codigo === id))
      .filter(Boolean) as Materia[];
    return [...materiasObligatorias, ...opts].filter(m => m.tipo !== 'requisito');
  }, [store.optativasSeleccionadas]);

  // Sets de dependencias rápidas
  const prereqs = useMemo(() => {
    if (!hoveredSubject) return new Set<string>();
    const pr = new Set<string>();
    
    // Función recursiva para obtener todo el árbol hacia atrás
    const getPrereqs = (cod: string) => {
      const mat = activeMaterias.find(m => m.codigo === cod);
      if (!mat) return;
      mat.correlativas.cursar.forEach(c => {
        if (!pr.has(c.codigo)) {
          pr.add(c.codigo);
          getPrereqs(c.codigo);
        }
      });
    };
    getPrereqs(hoveredSubject);
    return pr;
  }, [hoveredSubject, activeMaterias]);

  const dependents = useMemo(() => {
    if (!hoveredSubject) return new Set<string>();
    const dep = new Set<string>();
    
    // Función recursiva para obtener todo el árbol hacia adelante
    const getDependents = (cod: string) => {
      activeMaterias.forEach(m => {
        const reqs = m.correlativas.cursar.map(c => c.codigo);
        if (reqs.includes(cod) && !dep.has(m.codigo)) {
          dep.add(m.codigo);
          getDependents(m.codigo);
        }
      });
    };
    getDependents(hoveredSubject);
    return dep;
  }, [hoveredSubject, activeMaterias]);

  const years = [1, 2, 3, 4, 5];

  return (
    <div className="w-full h-full overflow-auto bg-[#0D1117] relative p-8 font-sans">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#30363D 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      <div className="relative z-10 min-w-max h-full flex gap-4 xl:gap-8 pb-10">
        {years.map(year => {
          const yearMaterias = activeMaterias.filter(m => m.anio === year);
          
          return (
            <div key={year} className="flex flex-col flex-none w-[280px] xl:w-[320px]">
              <div className="mb-6 flex items-center gap-3 border-b border-[#30363D] pb-3">
                <span className="font-mono text-[#79C0FF] text-xl font-bold">0{year}</span>
                <h2 className="text-[#C9D1D9] font-medium tracking-wide uppercase text-sm">Año {year}</h2>
              </div>
              
              <div className="flex flex-col gap-4">
                {yearMaterias.map(materia => {
                  const progreso = getMateriaProgreso(materia.codigo, store.progresoGlobal);
                  const isLocked = !materiaHabilitadaParaCursar(materia, store.progresoGlobal);
                  
                  let highlightState: 'none' | 'hovered' | 'prereq' | 'dependent' | 'dimmed' = 'none';
                  
                  if (hoveredSubject) {
                    if (hoveredSubject === materia.codigo) highlightState = 'hovered';
                    else if (prereqs.has(materia.codigo)) highlightState = 'prereq';
                    else if (dependents.has(materia.codigo)) highlightState = 'dependent';
                    else highlightState = 'dimmed';
                  }

                  return (
                    <SubjectCardNode
                      key={materia.codigo}
                      materia={materia}
                      estado={progreso?.estado || 'pendiente'}
                      isLocked={isLocked}
                      highlightState={highlightState}
                      onClick={(m) => setSelectedMateria(m)}
                      onMouseEnter={(cod) => setHoveredSubject(cod)}
                      onMouseLeave={() => setHoveredSubject(null)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selectedMateria && (
        <SubjectModal 
          materia={selectedMateria} 
          isOpen={true} 
          onClose={() => setSelectedMateria(null)} 
        />
      )}
    </div>
  );
}
