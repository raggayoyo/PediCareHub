'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Patient } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('');
};

export const columns: ColumnDef<Patient>[] = [
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Nombre
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const patient = row.original;
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={patient.avatarUrl} alt="Avatar" data-ai-hint="child portrait" />
            <AvatarFallback>{getInitials(patient.name)}</AvatarFallback>
          </Avatar>
          <span className="font-medium">{patient.name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'dob',
    header: 'Fecha de Nacimiento',
    cell: ({ row }) => {
        const date = new Date(row.getValue('dob'));
        return <div>{format(date, "d 'de' MMMM, yyyy", { locale: es })}</div>
    }
  },
  {
    accessorKey: 'sex',
    header: 'Sexo',
    cell: ({ row }) => {
      return (
        <Badge variant={row.getValue('sex') === 'Femenino' ? 'default' : 'secondary'} className="capitalize">
          {row.getValue('sex')}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'guardians',
    header: 'Tutor Legal',
    cell: ({ row }) => {
      const guardians = row.original.guardians;
      return <div>{guardians.length > 0 ? guardians[0].name : 'N/A'}</div>;
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const patient = row.original;
      return (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Abrir menú</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Acciones</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={`/dashboard/patients/${patient.id}`}>Ver Ficha</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Editar Paciente</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Eliminar Paciente</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];
