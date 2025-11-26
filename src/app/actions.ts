'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { users } from '@/lib/data';
import { getGrowthInsights } from '@/ai/flows/growth-insights';
import type { GrowthRecord } from '@/lib/types';

const loginSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export async function login(credentials: z.infer<typeof loginSchema>) {
  const parsedCredentials = loginSchema.safeParse(credentials);

  if (!parsedCredentials.success) {
    return { success: false, message: 'Datos de entrada inválidos.' };
  }

  const { username, password } = parsedCredentials.data;

  const user = users.find((u) => u.username === username);

  if (!user || user.passwordHash !== password) {
    return { success: false, message: 'Nombre de usuario o contraseña incorrectos.' };
  }

  const session = {
    userId: user.id,
    role: user.role,
    name: user.name,
  };

  cookies().set('session', JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });

  return { success: true, user };
}

export async function logout() {
  cookies().delete('session');
}

export async function fetchGrowthInsights(patientName: string, growthData: GrowthRecord[]) {
    try {
        const insights = await getGrowthInsights({
            patientName,
            growthData: growthData.map(d => ({
                weight: d.weight,
                height: d.height,
                headCircumference: d.headCircumference,
                ageInMonths: d.ageInMonths,
            })),
        });
        return { success: true, insights: insights.insights };
    } catch (error) {
        console.error("Error fetching growth insights:", error);
        return { success: false, error: "No se pudieron generar las observaciones de IA. Por favor, intente de nuevo." };
    }
}
