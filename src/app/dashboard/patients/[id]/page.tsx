import { patients } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Phone, Home, HeartPulse, Shield, Users, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PatientOverviewPage({ params }: { params: { id: string } }) {
  const patient = patients.find(p => p.id === params.id);

  if (!patient) {
    return <div>Paciente no encontrado</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between text-lg">
                        <span>Información de Contacto</span>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                            <Edit className="h-4 w-4" />
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="flex items-start">
                        <User className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">{patient.guardians[0].name}</p>
                            <p className="text-muted-foreground">Tutor Legal</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <Phone className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">{patient.guardians[0].phone}</p>
                            <p className="text-muted-foreground">Teléfono</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <Home className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">{patient.address}</p>
                            <p className="text-muted-foreground">Dirección</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between text-lg">
                        <span>Antecedentes Médicos</span>
                         <Button variant="ghost" size="icon" className="h-7 w-7">
                            <Edit className="h-4 w-4" />
                        </Button>
                    </CardTitle>
                </CardHeader>
                 <CardContent className="space-y-6 text-sm">
                    <div className="flex items-start">
                        <HeartPulse className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                        <div>
                            <h4 className="font-semibold">Médicos</h4>
                            <p className="text-muted-foreground">{patient.history.medical}</p>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <Shield className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                        <div>
                            <h4 className="font-semibold">Alérgicos</h4>
                            <p className="text-muted-foreground">{patient.history.allergies}</p>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <Users className="h-4 w-4 mr-3 mt-1 flex-shrink-0 text-muted-foreground" />
                        <div>
                            <h4 className="font-semibold">Familiares</h4>
                            <p className="text-muted-foreground">{patient.history.family}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
