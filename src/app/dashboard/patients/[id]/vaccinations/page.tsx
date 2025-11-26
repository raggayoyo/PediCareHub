import { patients } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';

export default function PatientVaccinationsPage({ params }: { params: { id: string } }) {
  const patient = patients.find(p => p.id === params.id);

  if (!patient) {
    return <div>Paciente no encontrado</div>;
  }

  const sortedVaccines = [...patient.vaccines].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Registro de Vacunación</CardTitle>
          <CardDescription>Historial de todas las vacunas aplicadas.</CardDescription>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Añadir Vacuna
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vacuna</TableHead>
              <TableHead>Fecha de Aplicación</TableHead>
              <TableHead className="text-right">Notas</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedVaccines.length > 0 ? (
              sortedVaccines.map((vaccine) => (
                <TableRow key={vaccine.id}>
                  <TableCell className="font-medium">{vaccine.vaccine}</TableCell>
                  <TableCell>{format(new Date(vaccine.date), "d 'de' MMMM, yyyy", { locale: es })}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{vaccine.notes || 'N/A'}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No hay vacunas registradas.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
