import { Patient, User } from '@/lib/types';
import { subMonths, format } from 'date-fns';

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Dra. Ana Morales',
    username: 'pediatra',
    passwordHash: 'password123', // In a real app, this would be a hash
    role: 'pediatra',
    avatar: '/avatars/01.png',
  },
  {
    id: 'user-2',
    name: 'Carlos Rivas',
    username: 'asistente',
    passwordHash: 'password123',
    role: 'asistente',
    avatar: '/avatars/02.png',
  },
];

const today = new Date();

export const patients: Patient[] = [
  {
    id: 'patient-1',
    name: 'Sofía Gómez',
    dob: format(subMonths(today, 12), 'yyyy-MM-dd'),
    sex: 'Femenino',
    address: 'Av. Siempreviva 742',
    avatarUrl: 'https://picsum.photos/seed/p1/100/100',
    guardians: [{ name: 'Mariana López', phone: '555-1111' }],
    vaccines: [
      { id: 'vac-1-1', vaccine: 'BCG', date: format(subMonths(today, 11), 'yyyy-MM-dd') },
      { id: 'vac-1-2', vaccine: 'Hepatitis B', date: format(subMonths(today, 10), 'yyyy-MM-dd') },
    ],
    growthRecords: [
      { id: 'gr-1-1', date: format(subMonths(today, 11), 'yyyy-MM-dd'), ageInMonths: 1, weight: 4.5, height: 55, headCircumference: 36 },
      { id: 'gr-1-2', date: format(subMonths(today, 8), 'yyyy-MM-dd'), ageInMonths: 4, weight: 6.2, height: 62, headCircumference: 40 },
      { id: 'gr-1-3', date: format(subMonths(today, 2), 'yyyy-MM-dd'), ageInMonths: 10, weight: 8.8, height: 71, headCircumference: 44 },
    ],
    visits: [
      { id: 'vis-1-1', date: format(subMonths(today, 4), 'yyyy-MM-dd'), diagnosis: 'Resfriado común', treatment: 'Paracetamol y reposo', evolution: 'Mejora favorable.' },
    ],
    history: {
      medical: 'Ninguno relevante.',
      surgical: 'Ninguno.',
      allergies: 'Ninguna conocida.',
      family: 'Padre con asma.',
    },
  },
  {
    id: 'patient-2',
    name: 'Mateo Rodríguez',
    dob: format(subMonths(today, 25), 'yyyy-MM-dd'),
    sex: 'Masculino',
    address: 'Calle Falsa 123',
    avatarUrl: 'https://picsum.photos/seed/p2/100/100',
    guardians: [{ name: 'Juan Rodríguez', phone: '555-2222' }],
    vaccines: [
        { id: 'vac-2-1', vaccine: 'SRP (1ra dosis)', date: format(subMonths(today, 13), 'yyyy-MM-dd') },
    ],
    growthRecords: [
        { id: 'gr-2-1', date: format(subMonths(today, 20), 'yyyy-MM-dd'), ageInMonths: 5, weight: 7.1, height: 66, headCircumference: 42 },
        { id: 'gr-2-2', date: format(subMonths(today, 13), 'yyyy-MM-dd'), ageInMonths: 12, weight: 9.5, height: 76, headCircumference: 46 },
    ],
    visits: [
        { id: 'vis-2-1', date: format(subMonths(today, 2), 'yyyy-MM-dd'), diagnosis: 'Otitis media', treatment: 'Amoxicilina', evolution: 'Recuperado.' },
    ],
    history: {
      medical: 'Reflujo gastroesofágico en lactancia.',
      surgical: 'Ninguno.',
      allergies: 'Alergia a la proteína de leche de vaca (superada).',
      family: 'Sin antecedentes relevantes.',
    },
  },
  {
    id: 'patient-3',
    name: 'Valentina Díaz',
    dob: format(subMonths(today, 6), 'yyyy-MM-dd'),
    sex: 'Femenino',
    address: 'Boulevard de los Sueños Rotos',
    avatarUrl: 'https://picsum.photos/seed/p3/100/100',
    guardians: [{ name: 'Lucía Díaz', phone: '555-3333' }],
    vaccines: [],
    growthRecords: [
        { id: 'gr-3-1', date: format(subMonths(today, 4), 'yyyy-MM-dd'), ageInMonths: 2, weight: 5.1, height: 58, headCircumference: 38 },
    ],
    visits: [],
    history: {
      medical: 'Ninguno.',
      surgical: 'Ninguno.',
      allergies: 'Ninguna conocida.',
      family: 'Ninguno.',
    },
  },
  {
    id: 'patient-4',
    name: 'Lucas Martínez',
    dob: format(subMonths(today, 38), 'yyyy-MM-dd'),
    sex: 'Masculino',
    address: 'Plaza Central 45',
    avatarUrl: 'https://picsum.photos/seed/p4/100/100',
    guardians: [{ name: 'Carlos Martínez', phone: '555-4444' }],
    vaccines: [],
    growthRecords: [],
    visits: [],
    history: {
      medical: 'Asma leve.',
      surgical: 'Ninguno.',
      allergies: 'Ácaros del polvo.',
      family: 'Madre con rinitis alérgica.',
    },
  }
];
