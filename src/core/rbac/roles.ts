export const Role = {
  ADMINISTRADOR: 'ADMINISTRADOR',
  RECEPCIONISTA: 'RECEPCIONISTA',
  ODONTOLOGO: 'ODONTOLOGO',
  PACIENTE: 'PACIENTE',
  CAJERO: 'CAJERO'
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  [Role.ADMINISTRADOR]: ['*'],
  [Role.RECEPCIONISTA]: ['view_patients', 'manage_appointments'],
  [Role.ODONTOLOGO]: ['view_patients', 'manage_medical_history'],
  [Role.PACIENTE]: ['view_own_appointments'],
  [Role.CAJERO]: ['manage_billing'],
};
