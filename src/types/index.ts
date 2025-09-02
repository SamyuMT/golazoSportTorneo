export interface TeamRepresentative {
  nombres: string;
  apellidos: string;
  correo: string;
  celular: string;
  aceptacion_datos: boolean;
  ip_aceptacion?: string;
  fecha_aceptacion?: string;
}

export interface Player {
  nombres: string;
  apellidos: string;
  cedula: string;
  celular: string;
  rol: 'Capitan' | 'Jugador' | 'Representante';
  talla_calzado: number;
}

export interface Team {
  nombre_equipo: string;
  logo?: File;
  logo_temp?: string; // Para almacenar el logo en base64
  representante: TeamRepresentative;
  jugadores: Player[];
}

export interface TeamFormData {
  step1: {
    nombre_equipo: string;
    logo?: File;
    logo_temp?: string; // Para almacenar el logo en base64
    representante_nombres: string;
    representante_apellidos: string;
    representante_correo: string;
    representante_celular: string;
    aceptacion_datos: boolean;
    ip_aceptacion?: string;
    fecha_aceptacion?: string;
  };
  step2: {
    jugadores: Player[];
  };
}
