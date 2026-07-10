import React, { useMemo, useState, useEffect, useCallback } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType
} from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import { materiasObligatorias, poolOptativas } from '../data/materias';
import { useAppStore } from '../store';
import { SubjectGraphNode } from './SubjectGraphNode';
import { SubjectModal } from './SubjectModal';
import { getMateriaProgreso, materiaHabilitadaParaCursar } from '../lib/businessLogic';
import type { Materia } from '../lib/types';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Edit2, Lock, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { getStyleProps } from './MobileFeedView';

const nodeTypes = {
  subject: SubjectGraphNode,
};

const nodeWidth = 260;
const nodeHeight = 120;

export function MobileGraphView() {
  const store = useAppStore();
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  
  const [focusedMateriaId, setFocusedMateriaId] = useState<string | null>(null);
  const [detailsMateria, setDetailsMateria] = useState<Materia | null>(null);
  const [editingMateria, setEditingMateria] = useState<Materia | null>(null);

  const activeMaterias = useMemo(() => {
    const opts = store.optativasSeleccionadas
      .map(id => poolOptativas.find(m => m.codigo === id))
      .filter(Boolean) as Materia[];
    return [...materiasObligatorias, ...opts].filter(m => m.tipo !== 'requisito');
  }, [store.optativasSeleccionadas]);

  // Recursively find all prerequisite nodes
  const prereqNodes = useMemo(() => {
    const pr = new Set<string>();
    if (!focusedMateriaId) return pr;
    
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
    getPrereqs(focusedMateriaId);
    pr.add(focusedMateriaId);
    return pr;
  }, [focusedMateriaId, activeMaterias]);

  // Recursively find all dependent nodes
  const dependentNodes = useMemo(() => {
    const dep = new Set<string>();
    if (!focusedMateriaId) return dep;
    
    const getDependents = (cod: string) => {
      activeMaterias.forEach(m => {
        const reqs = m.correlativas.cursar.map(c => c.codigo);
        if (reqs.includes(cod) && !dep.has(m.codigo)) {
          dep.add(m.codigo);
          getDependents(m.codigo);
        }
      });
    };
    getDependents(focusedMateriaId);
    dep.add(focusedMateriaId);
    return dep;
  }, [focusedMateriaId, activeMaterias]);

  const handleNodeClick = useCallback((codigo: string) => {
    setFocusedMateriaId(codigo);
    const mat = activeMaterias.find(m => m.codigo === codigo);
    if (mat) setDetailsMateria(mat);
  }, [activeMaterias]);

  useEffect(() => {
    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];
    
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));
    dagreGraph.setGraph({ rankdir: 'TB', ranksep: 100, nodesep: 50 });

    activeMaterias.forEach(materia => {
      const progreso = getMateriaProgreso(materia.codigo, store.progresoGlobal);
      const isLocked = !materiaHabilitadaParaCursar(materia, store.progresoGlobal);
      
      // Determine if node should be dimmed (if focus mode is active and it's not in the path)
      const isFocusedPath = !focusedMateriaId || prereqNodes.has(materia.codigo) || dependentNodes.has(materia.codigo);
      
      newNodes.push({
        id: materia.codigo,
        type: 'subject',
        position: { x: 0, y: 0 },
        data: {
          codigo: materia.codigo,
          nombre: materia.nombre,
          estado: progreso?.estado || "pendiente",
          isLocked,
          hasDependents: false, // Ocultamos el botón de expandir para esta vista
          isExpanded: false,
          onNodeClick: handleNodeClick,
          onExpandClick: () => {} // No usado aquí
        },
        style: {
          opacity: isFocusedPath ? 1 : 0.2,
          transition: 'opacity 0.3s ease'
        }
      });

      // Generamos TODAS las flechas, pero controlamos su visibilidad
      materia.correlativas.cursar.forEach(corr => {
        const isActivePrereqEdge = prereqNodes.has(corr.codigo) && prereqNodes.has(materia.codigo);
        const isActiveDependentEdge = dependentNodes.has(corr.codigo) && dependentNodes.has(materia.codigo);
        const isVisible = !!focusedMateriaId && (isActivePrereqEdge || isActiveDependentEdge);
        
        let color = '#30363D';
        if (isVisible) {
          color = isActivePrereqEdge ? '#D2A8FF' : '#79C0FF';
        }

        newEdges.push({
          id: `e-${corr.codigo}-${materia.codigo}`,
          source: corr.codigo,
          target: materia.codigo,
          type: 'default', // Bezier curve para evitar cruces ortogonales
          animated: isVisible,
          zIndex: isVisible ? 1000 : 0,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 15,
            height: 15,
            color: color,
          },
          style: {
            stroke: color,
            strokeWidth: isVisible ? 3 : 1,
            opacity: isVisible ? 1 : 0, // 0 opacity por defecto, desaparecen totalmente
            filter: isVisible ? `drop-shadow(0 0 5px ${color}80)` : 'none',
            transition: 'opacity 0.3s ease, stroke-width 0.3s ease'
          }
        });
      });
    });

    newNodes.forEach((node) => {
      dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
    });

    newEdges.forEach((edge) => {
      dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    newNodes.forEach((node) => {
      const nodeWithPosition = dagreGraph.node(node.id);
      node.targetPosition = 'top' as any;
      node.sourcePosition = 'bottom' as any;
      node.position = {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      };
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [activeMaterias, store.progresoGlobal, focusedMateriaId, prereqNodes, dependentNodes, handleNodeClick, setEdges, setNodes]);

  const closeBottomSheet = () => {
    setDetailsMateria(null);
    setFocusedMateriaId(null);
  };

  return (
    <div className="w-full h-full overflow-hidden bg-[#0D1117] relative font-sans" onClick={() => { if(!detailsMateria) setFocusedMateriaId(null) }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        minZoom={0.1}
        maxZoom={1.5}
        onPaneClick={() => { setFocusedMateriaId(null); setDetailsMateria(null); }}
      >
        <Background gap={24} size={1} color="#30363D" style={{ backgroundColor: '#0D1117' }} />
        <Controls className="bg-[#161B22] border-[#30363D] fill-[#8B949E] mb-12 sm:mb-0" />
      </ReactFlow>

      {/* Bottom Sheet for Details (Mobile Friendly Edit) */}
      <Sheet open={!!detailsMateria} onOpenChange={(open) => !open && closeBottomSheet()}>
        <SheetContent side="bottom" className="h-[40vh] bg-[#0D1117] border-t border-[#30363D] p-0 flex flex-col z-[100]">
          {detailsMateria && (() => {
            const progreso = getMateriaProgreso(detailsMateria.codigo, store.progresoGlobal);
            const isLocked = !materiaHabilitadaParaCursar(detailsMateria, store.progresoGlobal);
            const style = getStyleProps(progreso?.estado || 'pendiente', isLocked);
            
            return (
              <div className="p-6 h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <span className={cn("font-mono font-bold text-xl", style.textClass)}>{detailsMateria.codigo}</span>
                  <Badge variant="outline" className={cn("font-mono text-xs normal-case", style.badge.className)}>
                    {style.badge.label}
                  </Badge>
                </div>
                <h2 className="text-[#C9D1D9] text-xl font-bold mb-auto">{detailsMateria.nombre}</h2>
                
                <Button 
                  className="w-full bg-[#161B22] border border-[#30363D] text-[#C9D1D9] hover:bg-[#30363D] mt-6 py-6 text-lg"
                  onClick={() => {
                    setDetailsMateria(null);
                    setEditingMateria(detailsMateria);
                  }}
                >
                  <Edit2 className="w-5 h-5 mr-2" /> Editar Estado
                </Button>
              </div>
            );
          })()}
        </SheetContent>
      </Sheet>

      {/* Standard Edit Modal */}
      {editingMateria && (
        <SubjectModal 
          materia={editingMateria} 
          isOpen={true} 
          onClose={() => { setEditingMateria(null); setFocusedMateriaId(null); }} 
        />
      )}
    </div>
  );
}
