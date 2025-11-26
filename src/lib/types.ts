export type User = {
  id: string;
  name: string;
  username: string;
  passwordHash: string;
  role: 'pediatra' | 'asistente';
  avatar: string;
};

export type Guardian = {
  name: string;
  phone: string;
};

export type Vaccine = {
  id: string;
  vaccine: string;
  date: string;
  notes?: string;
};

export type GrowthRecord = {
  id: string;
  date: string;
  ageInMonths: number;
  weight: number;
  height: number;
  headCircumference: number;
};

export type Visit = {
  id: string;
  date: string;
  diagnosis: string;
  treatment: string;
  evolution: string;
};

export type MedicalHistory = {
  medical: string;
  surgical: string;
  allergies: string;
  family: string;
};

export type Patient = {
  id: string;
  name: string;
  dob: string;
  sex: 'Masculino' | 'Femenino';
  address: string;
  avatarUrl: string;
  guardians: Guardian[];
  vaccines: Vaccine[];
  growthRecords: GrowthRecord[];
  visits: Visit[];
  history: MedicalHistory;
};
