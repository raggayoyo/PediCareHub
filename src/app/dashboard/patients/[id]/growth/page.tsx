import { patients } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GrowthChart } from '@/components/app/patients/growth-chart';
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
import GrowthInsights from '@/components/app/patients/growth-insights';

export default function PatientGrowthPage({ params }: { params: { id: string } }) {
  const patient = patients.find(p => p.id === params.id);

  if (!patient) {
    return <div>Paciente no encontrado</div>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
            <Card>
                <CardHeader>
                <CardTitle>Curva de Crecimiento (Peso)</CardTitle>
                <CardDescription>Visualización del historial de peso del paciente.</CardDescription>
                </CardHeader>
                <CardContent>
                <GrowthChart data={patient.growthRecords} />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Registros de Crecimiento</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Edad</TableHead>
                                <TableHead className="text-right">Peso (kg)</TableHead>
                                <TableHead className="text-right">Talla (cm)</TableHead>
                                <TableHead className="text-right">P. Cefálico (cm)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {patient.growthRecords.map((record) => (
                                <TableRow key={record.id}>
                                <TableCell>{format(new Date(record.date), "d MMM yyyy", { locale: es })}</TableCell>
                                <TableCell>{record.ageInMonths} meses</TableCell>
                                <TableCell className="text-right">{record.weight}</TableCell>
                                <TableCell className="text-right">{record.height}</TableCell>
                                <TableCell className="text-right">{record.headCircumference}</TableCell>
                                </TableRow>
                            ))}
                             {patient.growthRecords.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center">
                                    No hay registros de crecimiento.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
            <GrowthInsights patient={patient} />
        </div>
    </div>
  );
}
