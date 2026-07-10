import React from 'react';
import { useAppStore } from '../store';
import { poolOptativas } from '../data/materias';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cumpleReglaOptativas } from '../lib/businessLogic';
import { SubjectCard } from './SubjectCard';

export function ElectivesSection() {
  const store = useAppStore();
  const ruleMet = cumpleReglaOptativas(store.progresoGlobal);
  
  const opt1 = store.optativasSeleccionadas[0] || "";
  const opt2 = store.optativasSeleccionadas[1] || "";

  const handleSelect = (index: number, val: string) => {
    const newOpts = [...store.optativasSeleccionadas];
    newOpts[index] = val;
    // ensure size
    if (newOpts.length === 1 && index === 1) newOpts.unshift(""); 
    store.setOptativas(newOpts.filter(v => v !== ""));
  };

  return (
    <div className="mb-8 p-6 border rounded-lg bg-card text-card-foreground">
      <h2 className="text-xl font-bold mb-2">Materias Optativas</h2>
      <p className="text-sm text-muted-foreground mb-4">
        Regla general: Debe tener al menos 15 materias aprobadas o 18 materias cursadas para poder cursar/rendir estas materias.
        <br/>
        Estado actual: {ruleMet ? <span className="text-green-500 font-bold">Cumple requisito</span> : <span className="text-red-500 font-bold">No cumple requisito</span>}
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Optativa 1 (G0037)</label>
          <Select disabled={!ruleMet} value={opt1} onValueChange={(val) => handleSelect(0, val)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar optativa" />
            </SelectTrigger>
            <SelectContent>
              {poolOptativas.map(opt => (
                <SelectItem key={`opt1-${opt.codigo}`} value={opt.codigo} disabled={opt.codigo === opt2}>
                  {opt.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {opt1 && <div className="mt-4"><SubjectCard codigo={opt1} /></div>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Optativa 2 (G0038)</label>
          <Select disabled={!ruleMet} value={opt2} onValueChange={(val) => handleSelect(1, val)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar optativa" />
            </SelectTrigger>
            <SelectContent>
              {poolOptativas.map(opt => (
                <SelectItem key={`opt2-${opt.codigo}`} value={opt.codigo} disabled={opt.codigo === opt1}>
                  {opt.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {opt2 && <div className="mt-4"><SubjectCard codigo={opt2} /></div>}
        </div>
      </div>
    </div>
  );
}
