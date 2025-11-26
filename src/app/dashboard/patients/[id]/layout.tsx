'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { patients } from "@/lib/data"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Baby, Syringe, LineChart, Stethoscope, UserSquare } from "lucide-react"

const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
}

const tabs = [
    { name: 'Resumen', href: '', icon: UserSquare },
    { name: 'Crecimiento', href: '/growth', icon: LineChart },
    { name: 'Consultas', href: '/visits', icon: Stethoscope },
    { name: 'Vacunas', href: '/vaccinations', icon: Syringe },
]

export default function PatientLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { id: string }
}) {
  const pathname = usePathname()
  const patient = patients.find(p => p.id === params.id)
  
  if (!patient) {
    return <div>Paciente no encontrado</div>
  }

  const basePath = `/dashboard/patients/${params.id}`

  return (
    <div className="space-y-6">
        <header className="flex items-center space-x-4">
            <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                <AvatarImage src={patient.avatarUrl} alt={patient.name} data-ai-hint="child portrait" />
                <AvatarFallback className="text-3xl">{getInitials(patient.name)}</AvatarFallback>
            </Avatar>
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight">{patient.name}</h1>
                <p className="text-muted-foreground">{patient.sex}, nacido el {new Date(patient.dob).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
        </header>

        <nav className="flex items-center space-x-2 border-b">
        {tabs.map((tab) => {
          const href = `${basePath}${tab.href}`
          const isActive = pathname === href
          const Icon = tab.icon;
          return (
            <Link
              key={tab.name}
              href={href}
              className={cn(
                "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-t-md",
                isActive
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.name}
            </Link>
          )
        })}
      </nav>

      <div className="mt-6">
        {children}
      </div>
    </div>
  )
}
