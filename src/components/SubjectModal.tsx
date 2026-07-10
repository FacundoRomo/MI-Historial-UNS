import React, { useState } from 'react';
import type { Materia, EstadoMateria, IntentoNota } from '../lib/types';
import { useAppStore } from '../store';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SubjectModalProps {
  materia: Materia;
  isOpen: boolean;
  onClose: () => void;
}

export function SubjectModal({ materia, isOpen, onClose }: SubjectModalProps) {
  const store = useAppStore();
  const progreso = store.progresoGlobal.find((p) => p.codigo === materia.codigo);
  
  const [estado, setEstado] = useState<EstadoMateria>(progreso?.estado || "pendiente");
  const [notaFinal, setNotaFinal] = useState<string>(progreso?.notaFinal?.toString() || "");
  const [fecha, setFecha] = useState<string>(progreso?.fechaAprobacion || "");
  const [tipo, setTipo] = useState<"examen" | "promocion" | "">(progreso?.tipoAprobacion || "");

  const handleSave = () => {
    let nota: number | "AP" | "N/A" | undefined = undefined;
    if (notaFinal === "AP" || notaFinal === "N/A") {
      nota = notaFinal;
    } else if (notaFinal) {
      nota = parseFloat(notaFinal);
    }
    
    store.setEstadoMateria(
      materia.codigo, 
      estado, 
      nota, 
      tipo || undefined, 
      fecha || undefined
    );
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{materia.nombre}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label className="text-right text-sm font-medium">Estado</label>
            <div className="col-span-3">
              <Select value={estado} onValueChange={(val) => setEstado(val as EstadoMateria)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pendiente">Pendiente</SelectItem>
                  <SelectItem value="cursando">Cursando</SelectItem>
                  <SelectItem value="cursada_pendiente_final">Cursada - Falta Final</SelectItem>
                  <SelectItem value="cursada_desaprobada">Cursada Desaprobada</SelectItem>
                  <SelectItem value="aprobada">Aprobada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {estado === "aprobada" && (
            <>
              <div className="grid grid-cols-4 items-center gap-4">
                <label className="text-right text-sm font-medium">Nota</label>
                <div className="col-span-3">
                  <input 
                    type="text" 
                    value={notaFinal} 
                    onChange={e => setNotaFinal(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    placeholder="Ej. 8, AP" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <label className="text-right text-sm font-medium">Tipo</label>
                <div className="col-span-3">
                  <Select value={tipo} onValueChange={(val) => setTipo(val as "examen" | "promocion")}>
                    <SelectTrigger>
                      <SelectValue placeholder="Examen o Promoción" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="examen">Examen</SelectItem>
                      <SelectItem value="promocion">Promoción</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <label className="text-right text-sm font-medium">Fecha</label>
                <div className="col-span-3">
                  <input 
                    type="date" 
                    value={fecha} 
                    onChange={e => setFecha(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  />
                </div>
              </div>
            </>
          )}
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleSave}>Guardar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
