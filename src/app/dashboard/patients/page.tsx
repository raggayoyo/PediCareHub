import { patients } from '@/lib/data';
import { columns } from '@/components/app/patients/columns';
import { DataTable } from '@/components/app/patients/data-table';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default async function PatientsPage() {
  const data = patients;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
            <h2 className="text-2xl font-bold tracking-tight font-headline">Gestión de Pacientes</h2>
            <p className="text-muted-foreground">
                Aquí puedes ver y gestionar todos los pacientes.
            </p>
        </div>
        <Link href="/dashboard/patients/new">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Registrar Paciente
            </Button>
        </Link>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
