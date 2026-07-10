import React from 'react';
import { DashboardPanel } from './components/DashboardPanel';
import { ElectivesSection } from './components/ElectivesSection';
import { MobileFeedView } from './components/MobileFeedView';
import { SubjectCard } from './components/SubjectCard';
import { materiasObligatorias } from './data/materias';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useAppStore } from './store';
import { RefreshCcw, Menu } from 'lucide-react';

export default function App() {
  const resetToSemilla = useAppStore(s => s.resetToSemilla);
  const requisitos = materiasObligatorias.filter(m => m.tipo === "requisito");

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#0D1117] relative">
      {/* Sidebar Menu */}
      <div className="absolute top-4 left-4 z-50 flex gap-2">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="bg-[#161B22] border-[#30363D] text-[#C9D1D9] hover:bg-[#30363D] hover:text-white shadow-md">
              <Menu className="mr-2 h-4 w-4" /> Estadísticas y Optativas
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[400px] sm:w-[540px] overflow-y-auto bg-[#0D1117] border-[#30363D] text-[#C9D1D9] z-[200]">
            <SheetHeader className="mb-6">
              <SheetTitle className="text-white">Menú Académico</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-8">
              <div className="flex justify-between items-center">
                <Button variant="destructive" size="sm" onClick={resetToSemilla}>
                  <RefreshCcw className="mr-2 h-4 w-4" /> Reset a Semilla
                </Button>
              </div>
              <DashboardPanel />
              <ElectivesSection />
              <div>
                <h3 className="text-xl font-semibold mb-4 text-[#79C0FF]">Requisitos Extracurriculares</h3>
                <div className="grid grid-cols-1 gap-4">
                  {requisitos.map(m => <SubjectCard key={m.codigo} codigo={m.codigo} />)}
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Fullscreen Mobile Feed */}
      <MobileFeedView />
    </div>
  );
}
