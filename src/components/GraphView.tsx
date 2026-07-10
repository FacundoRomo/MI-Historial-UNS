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

const nodeTypes = {
  subject: SubjectGraphNode,
};

const nodeWidth = 260;
const nodeHeight = 120;

export function GraphView() {
  const store = useAppStore();
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(null);

  // Inicializar solo con materias de 1er año
  const [visibleNodeIds, setVisibleNodeIds] = useState<Set<string>>(() => {
    const s = new Set<string>();
    materiasObligatorias.forEach(m => {
      if (m.anio === 1) s.add(m.codigo);
    });
    return s;
  });
  
  // Nodos expandidos para el icono
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  const activeMaterias = useMemo(() => {
    const opts = store.optativasSeleccionadas
      .map(id => poolOptativas.find(m => m.codigo === id))
      .filter(Boolean) as Materia[];
    return [...materiasObligatorias, ...opts];
  }, [store.optativasSeleccionadas]);

  const handleExpandClick = useCallback((codigo: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      const nextVisible = new Set(visibleNodeIds);
      
      if (!next.has(codigo)) {
        next.add(codigo);
        // Buscar las materias que tienen 'codigo' en sus correlativas de cursar
        activeMaterias.forEach(m => {
          const reqs = m.correlativas.cursar.map(c => c.codigo);
          if (reqs.includes(codigo)) {
            nextVisible.add(m.codigo);
          }
        });
      }
      
      setVisibleNodeIds(nextVisible);
      return next;
    });
  }, [activeMaterias, visibleNodeIds]);

  useEffect(() => {
    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];
    
    // Instanciar un nuevo grafo en cada render para no acumular basura
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));
    dagreGraph.setGraph({ rankdir: 'TB', ranksep: 80, nodesep: 50 });

    // Dependencias calculadas para saber si el nodo tiene hijos
    const childrenMap = new Map<string, boolean>();
    activeMaterias.forEach(m => {
      m.correlativas.cursar.forEach(c => {
        childrenMap.set(c.codigo, true);
      });
    });

    activeMaterias.forEach(materia => {
      if (!visibleNodeIds.has(materia.codigo)) return;

      const progreso = getMateriaProgreso(materia.codigo, store.progresoGlobal);
      const isLocked = !materiaHabilitadaParaCursar(materia, store.progresoGlobal);
      const hasDependents = !!childrenMap.get(materia.codigo);
      const isExpanded = expandedNodes.has(materia.codigo);
      
      newNodes.push({
        id: materia.codigo,
        type: 'subject',
        position: { x: 0, y: 0 },
        data: {
          codigo: materia.codigo,
          nombre: materia.nombre,
          estado: progreso?.estado || "pendiente",
          isLocked,
          hasDependents,
          isExpanded,
          onNodeClick: (codigo: string) => {
            const mat = activeMaterias.find(m => m.codigo === codigo);
            if (mat) setSelectedMateria(mat);
          },
          onExpandClick: handleExpandClick
        }
      });

      // Flechas de cursada solo entre nodos visibles
      materia.correlativas.cursar.forEach(corr => {
        if (visibleNodeIds.has(corr.codigo) && visibleNodeIds.has(materia.codigo)) {
          newEdges.push({
            id: `e-${corr.codigo}-${materia.codigo}`,
            source: corr.codigo,
            target: materia.codigo,
            type: 'smoothstep',
            animated: !isLocked,
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 15,
              height: 15,
              color: isLocked ? '#30363D' : '#7CE38B',
            },
            style: {
              stroke: isLocked ? '#30363D' : '#7CE38B',
              strokeWidth: isLocked ? 1 : 2,
              opacity: isLocked ? 0.4 : 0.8,
            }
          });
        }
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
  }, [activeMaterias, store.progresoGlobal, visibleNodeIds, expandedNodes, handleExpandClick, setEdges, setNodes]);

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        minZoom={0.1}
        maxZoom={1.5}
      >
        <Background gap={24} size={1} color="#30363D" style={{ backgroundColor: '#0D1117' }} />
        <Controls className="bg-[#161B22] border-[#30363D] fill-[#8B949E]" />
      </ReactFlow>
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
