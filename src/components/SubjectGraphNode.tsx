import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Lock, Unlock, ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { EstadoMateria } from '../lib/types';

interface NodeData {
  codigo: string;
  nombre: string;
  estado: EstadoMateria;
  isLocked: boolean;
  hasDependents: boolean;
  isExpanded: boolean;
  onNodeClick: (codigo: string) => void;
  onExpandClick: (codigo: string) => void;
}

export function SubjectGraphNode({ data }: { data: NodeData }) {
  const getStyleProps = (estado: EstadoMateria, isLocked: boolean) => {
    if (isLocked) {
      return {
        borderClass: "border-[#30363D]",
        bgClass: "bg-[#0D1117]",
        textClass: "text-[#8B949E]", // Comment color
        badge: { className: "bg-[#21262D] text-[#8B949E] border-[#30363D]", label: "// LOCKED" }
      };
    }
    switch (estado) {
      case 'aprobada': 
        return { 
          borderClass: "border-[#2EA043]", 
          bgClass: "bg-[#161B22]", 
          textClass: "text-[#7CE38B]", // String color
          badge: { className: "bg-[#2EA043]/10 text-[#7CE38B] border-[#2EA043]/30", label: `"APROBADA"` }
        };
      case 'cursada_pendiente_final': 
        return { 
          borderClass: "border-[#D2A8FF]/50", 
          bgClass: "bg-[#161B22]", 
          textClass: "text-[#D2A8FF]", // Keyword color
          badge: { className: "bg-[#D2A8FF]/10 text-[#D2A8FF] border-[#D2A8FF]/30", label: "type FaltaFinal" }
        };
      case 'cursando': 
        return { 
          borderClass: "border-[#79C0FF]/50", 
          bgClass: "bg-[#161B22]", 
          textClass: "text-[#79C0FF]", // Variable color
          badge: { className: "bg-[#79C0FF]/10 text-[#79C0FF] border-[#79C0FF]/30", label: "let cursando" }
        };
      case 'cursada_desaprobada': 
        return { 
          borderClass: "border-[#FFA198]/50", 
          bgClass: "bg-[#161B22]", 
          textClass: "text-[#FFA198]", // Error color
          badge: { className: "bg-[#FFA198]/10 text-[#FFA198] border-[#FFA198]/30", label: "throw Error()" }
        };
      case 'pendiente': default: 
        return { 
          borderClass: "border-[#30363D]", 
          bgClass: "bg-[#161B22]", 
          textClass: "text-[#C9D1D9]", // Default text
          badge: { className: "bg-[#21262D] text-[#8B949E] border-[#30363D]", label: "TODO()" }
        };
    }
  };

  const styleConfig = getStyleProps(data.estado, data.isLocked);

  return (
    <div 
      className={cn(
        "flex flex-col rounded-sm transition-all duration-150 w-[260px] relative border font-sans",
        styleConfig.borderClass,
        styleConfig.bgClass,
        data.isLocked ? "opacity-60" : "hover:border-opacity-100 z-10 hover:shadow-lg shadow-black"
      )}
    >
      <Handle type="target" position={Position.Top} className="w-0 h-0 border-0 bg-transparent" />
      
      {/* Clickable body for editing */}
      <div 
        className="flex flex-col p-4 cursor-pointer rounded-t-sm transition-colors hover:bg-white/5" 
        onClick={() => data.onNodeClick(data.codigo)}
      >
        <div className="flex justify-between items-start mb-3 gap-2">
          <div className="flex items-center gap-2 font-mono">
            {data.isLocked ? 
              <Lock size={14} className="text-[#8B949E] shrink-0" /> : 
              <Unlock size={14} className={cn("shrink-0", styleConfig.textClass)} />
            }
            <span className={cn("font-bold text-[14px] tracking-wide leading-tight text-left", styleConfig.textClass)}>
              {data.codigo}
            </span>
          </div>
          <Badge variant="outline" className={cn("font-mono text-[10px] px-1.5 py-0 h-5 font-medium tracking-wider normal-case", styleConfig.badge.className)}>
            {styleConfig.badge.label}
          </Badge>
        </div>
        <span className={cn("text-sm text-left leading-relaxed", data.isLocked ? "text-[#8B949E]" : "text-[#C9D1D9]")}>
          {data.nombre}
        </span>
      </div>

      {/* Expand button at bottom */}
      {data.hasDependents && (
        <div 
          className="flex justify-center border-t border-[#30363D] py-1 hover:bg-[#30363D]/50 cursor-pointer rounded-b-sm transition-colors group"
          onClick={(e) => {
            e.stopPropagation();
            data.onExpandClick(data.codigo);
          }}
        >
          {data.isExpanded ? 
            <ChevronUp size={16} className="text-[#8B949E] group-hover:text-[#C9D1D9] transition-colors" /> : 
            <ChevronDown size={16} className="text-[#8B949E] group-hover:text-[#C9D1D9] transition-colors" />
          }
        </div>
      )}

      <Handle type="source" position={Position.Bottom} className="w-0 h-0 border-0 bg-transparent" />
    </div>
  );
}
