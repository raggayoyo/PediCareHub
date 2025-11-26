import { patients } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Calendar, Pill, Activity } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function PatientVisitsPage({ params }: { params: { id: string } }) {
  const patient = patients.find(p => p.id === params.id);

  if (!patient) {
    return <div>Paciente no encontrado</div>;
  }

  const sortedVisits = [...patient.visits].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Historial de Consultas</CardTitle>
            <CardDescription>Registro de todas las visitas y evoluciones del paciente.</CardDescription>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Registrar Consulta
        </Button>
      </CardHeader>
      <CardContent>
        {sortedVisits.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {sortedVisits.map((visit) => (
              <AccordionItem value={visit.id} key={visit.id}>
                <AccordionTrigger className="font-semibold text-base">
                  Consulta del {format(new Date(visit.date), "d 'de' MMMM, yyyy", { locale: es })}
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2 text-sm">
                  <div className="flex items-start">
                    <Calendar className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <h4 className="font-semibold">Diagnóstico</h4>
                      <p className="text-muted-foreground">{visit.diagnosis}</p>
                    </div>
                  </div>
                   <div className="flex items-start">
                    <Pill className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <h4 className="font-semibold">Tratamiento</h4>
                      <p className="text-muted-foreground">{visit.treatment}</p>
                    </div>
                  </div>
                   <div className="flex items-start">
                    <Activity className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                    <div>
                      <h4 className="font-semibold">Evolución</h4>
                      <p className="text-muted-foreground">{visit.evolution}</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">No hay consultas registradas para este paciente.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
