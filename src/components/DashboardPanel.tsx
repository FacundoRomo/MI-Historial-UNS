import React from 'react';
import { useAppStore } from '../store';
import { calcularPromedios, calcularAvance } from '../lib/businessLogic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export function DashboardPanel() {
  const progresoGlobal = useAppStore((state) => state.progresoGlobal);
  const promedios = calcularPromedios(progresoGlobal);
  const avance = calcularAvance(progresoGlobal);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Promedio General</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{promedios.general.toFixed(2)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Promedio s/ Aplazos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{promedios.sinAplazos.toFixed(2)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avance ({avance.porcentaje.toFixed(2)}%)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avance.aprobadas} / {avance.requeridas}</div>
          <Progress value={avance.porcentaje} className="mt-2" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Otros Requisitos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm">Idioma: {avance.requisitosAprobados}/{avance.requisitosRequeridos}</div>
          <div className="text-sm">Optativas: {avance.optativasAprobadas}/{avance.optativasRequeridas}</div>
        </CardContent>
      </Card>
    </div>
  );
}
