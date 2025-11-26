'use client';

import React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { fetchGrowthInsights } from '@/app/actions';
import type { Patient } from '@/lib/types';
import { Sparkles, Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const initialState = {
  insights: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        'Generando...'
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generar Observaciones
        </>
      )}
    </Button>
  );
}

export default function GrowthInsights({ patient }: { patient: Patient }) {
  const [state, formAction] = useFormState(
    (prevState: any, formData: FormData) => fetchGrowthInsights(patient.name, patient.growthRecords),
    initialState
  );

  return (
    <Card className="bg-primary/5 border-primary/20">
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="text-primary" />
            <span>Observaciones con IA</span>
          </CardTitle>
          <CardDescription>
            Analizar los datos de crecimiento para identificar patrones o
            posibles preocupaciones.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[150px]">
          {useFormStatus().pending && !state.insights ? (
             <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
             </div>
          ) : state.insights ? (
            <p className="text-sm text-foreground/80">{state.insights}</p>
          ) : (
            <div className="text-sm text-center text-muted-foreground pt-8">
                Haga clic en el botón para generar un análisis.
            </div>
          )}
          {state.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
