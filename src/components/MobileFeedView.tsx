import React, { useMemo, useState } from 'react';
import { materiasObligatorias, poolOptativas } from '../data/materias';
import { useAppStore } from '../store';
import { getMateriaProgreso, materiaHabilitadaParaCursar } from '../lib/businessLogic';
import type { EstadoMateria, Materia } from '../lib/types';
import { Lock, Unlock, Edit2, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { SubjectModal } from './SubjectModal';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

export const getStyleProps = (estado: EstadoMateria, isLocked: boolean) => {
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

function SubjectFeedCard({ materia, estado, isLocked, onClick }: { materia: Materia; estado: EstadoMateria; isLocked: boolean; onClick: () => void }) {
  const styleConfig = getStyleProps(estado, isLocked);

  return (
    <div 
      onClick={onClick}
      className={cn(
        "flex flex-col p-4 cursor-pointer rounded-sm transition-all relative border font-sans w-full active:scale-[0.98]",
        styleConfig.borderClass,
        styleConfig.bgClass
      )}
    >
      <div className="flex justify-between items-start mb-2 gap-2">
        <div className="flex items-center gap-2 font-mono">
          {isLocked ? 
            <Lock size={14} className="text-[#8B949E] shrink-0" /> : 
            <Unlock size={14} className={cn("shrink-0", styleConfig.textClass)} />
          }
          <span className={cn("font-bold text-[14px] tracking-wide leading-tight text-left", styleConfig.textClass)}>
            {materia.codigo}
          </span>
        </div>
        <Badge variant="outline" className={cn("font-mono text-[10px] px-1.5 py-0 h-5 font-medium tracking-wider normal-case shrink-0", styleConfig.badge.className)}>
          {styleConfig.badge.label}
        </Badge>
      </div>
      <span className={cn("text-sm text-left leading-relaxed font-medium", isLocked ? "text-[#8B949E]" : "text-[#C9D1D9]")}>
        {materia.nombre}
      </span>
    </div>
  );
}

function MiniSubjectRow({ materia, estado, isLocked }: { materia: Materia; estado: EstadoMateria; isLocked: boolean }) {
  const styleConfig = getStyleProps(estado, isLocked);
  return (
    <div className={cn("flex items-center justify-between p-2 rounded-sm border mb-2", styleConfig.borderClass, styleConfig.bgClass)}>
      <span className={cn("text-xs font-mono font-bold truncate max-w-[120px]", styleConfig.textClass)}>{materia.codigo}</span>
      <span className="text-[10px] text-[#8B949E] truncate mx-2 flex-1 text-right">{materia.nombre}</span>
      <Badge variant="outline" className={cn("font-mono text-[8px] px-1 py-0 h-4 normal-case shrink-0", styleConfig.badge.className)}>
        {styleConfig.badge.label}
      </Badge>
    </div>
  );
}

export function MobileFeedView() {
  const store = useAppStore();
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(null);
  const [detailsMateria, setDetailsMateria] = useState<Materia | null>(null);

  const activeMaterias = useMemo(() => {
    const opts = store.optativasSeleccionadas
      .map(id => poolOptativas.find(m => m.codigo === id))
      .filter(Boolean) as Materia[];
    return [...materiasObligatorias, ...opts].filter(m => m.tipo !== 'requisito');
  }, [store.optativasSeleccionadas]);

  const years = [1, 2, 3, 4, 5];

  // Helper arrays for the Bottom Sheet
  const prereqs = useMemo(() => {
    if (!detailsMateria) return [];
    return detailsMateria.correlativas.cursar.map(c => activeMaterias.find(m => m.codigo === c.codigo)).filter(Boolean) as Materia[];
  }, [detailsMateria, activeMaterias]);

  const unlocks = useMemo(() => {
    if (!detailsMateria) return [];
    return activeMaterias.filter(m => m.correlativas.cursar.some(c => c.codigo === detailsMateria.codigo));
  }, [detailsMateria, activeMaterias]);

  return (
    <div className="w-full h-full overflow-y-auto bg-[#0D1117] relative p-4 pb-20 font-sans">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none fixed" 
           style={{ backgroundImage: 'radial-gradient(#30363D 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col gap-8 mt-12">
        {years.map(year => {
          const yearMaterias = activeMaterias.filter(m => m.anio === year);
          if (yearMaterias.length === 0) return null;
          
          return (
            <div key={year} className="flex flex-col">
              <div className="mb-4 flex items-center gap-3 border-b border-[#30363D] pb-2 sticky top-0 bg-[#0D1117]/90 backdrop-blur-md z-20 py-2">
                <span className="font-mono text-[#79C0FF] text-lg font-bold">0{year}</span>
                <h2 className="text-[#C9D1D9] font-medium tracking-wide uppercase text-xs">Año {year}</h2>
              </div>
              
              <div className="flex flex-col gap-3">
                {yearMaterias.map(materia => {
                  const progreso = getMateriaProgreso(materia.codigo, store.progresoGlobal);
                  const isLocked = !materiaHabilitadaParaCursar(materia, store.progresoGlobal);
                  
                  return (
                    <SubjectFeedCard
                      key={materia.codigo}
                      materia={materia}
                      estado={progreso?.estado || 'pendiente'}
                      isLocked={isLocked}
                      onClick={() => setDetailsMateria(materia)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Sheet for Details */}
      <Sheet open={!!detailsMateria} onOpenChange={(open) => !open && setDetailsMateria(null)}>
        <SheetContent side="bottom" className="h-[85vh] bg-[#0D1117] border-t border-[#30363D] p-0 flex flex-col">
          {detailsMateria && (() => {
            const progreso = getMateriaProgreso(detailsMateria.codigo, store.progresoGlobal);
            const isLocked = !materiaHabilitadaParaCursar(detailsMateria, store.progresoGlobal);
            const style = getStyleProps(progreso?.estado || 'pendiente', isLocked);
            
            return (
              <>
                <div className="p-6 border-b border-[#30363D] shrink-0">
                  <div className="flex justify-between items-start mb-2">
                    <span className={cn("font-mono font-bold text-lg", style.textClass)}>{detailsMateria.codigo}</span>
                    <Badge variant="outline" className={cn("font-mono text-[10px] normal-case", style.badge.className)}>
                      {style.badge.label}
                    </Badge>
                  </div>
                  <h2 className="text-[#C9D1D9] text-lg font-bold mb-4">{detailsMateria.nombre}</h2>
                  
                  {progreso?.notaFinal && progreso.estado === 'aprobada' && (
                    <div className="mb-4 bg-[#2EA043]/10 border border-[#2EA043]/30 text-[#7CE38B] font-mono px-4 py-2 rounded-sm inline-block">
                      Nota Final: <span className="font-bold text-xl">{progreso.notaFinal}</span>
                    </div>
                  )}
                  
                  <Button 
                    className="w-full bg-[#161B22] border border-[#30363D] text-[#C9D1D9] hover:bg-[#30363D]"
                    onClick={() => {
                      setDetailsMateria(null);
                      setSelectedMateria(detailsMateria);
                    }}
                  >
                    <Edit2 className="w-4 h-4 mr-2" /> Editar Estado y Nota
                  </Button>
                </div>

                <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                  {prereqs.length > 0 && (
                    <div>
                      <h3 className="text-xs font-mono text-[#8B949E] uppercase mb-3 flex items-center gap-2">
                        <Lock className="w-3 h-3" /> Requiere
                      </h3>
                      {prereqs.map(p => (
                        <MiniSubjectRow 
                          key={p.codigo} 
                          materia={p} 
                          estado={getMateriaProgreso(p.codigo, store.progresoGlobal)?.estado || 'pendiente'} 
                          isLocked={!materiaHabilitadaParaCursar(p, store.progresoGlobal)} 
                        />
                      ))}
                    </div>
                  )}

                  {unlocks.length > 0 && (
                    <div>
                      <h3 className="text-xs font-mono text-[#8B949E] uppercase mb-3 flex items-center gap-2">
                        <ArrowRight className="w-3 h-3" /> Desbloquea
                      </h3>
                      {unlocks.map(u => (
                        <MiniSubjectRow 
                          key={u.codigo} 
                          materia={u} 
                          estado={getMateriaProgreso(u.codigo, store.progresoGlobal)?.estado || 'pendiente'} 
                          isLocked={!materiaHabilitadaParaCursar(u, store.progresoGlobal)} 
                        />
                      ))}
                    </div>
                  )}
                  
                  {prereqs.length === 0 && unlocks.length === 0 && (
                     <div className="text-center text-[#8B949E] text-sm py-8 font-mono">
                        // No dependencies found
                     </div>
                  )}
                </div>
              </>
            );
          })()}
        </SheetContent>
      </Sheet>

      {/* Standard Edit Modal */}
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
