import * as yup from 'yup';

const phoneRegExp = /^\+57[0-9]{10}$/;

const step1Schema = yup.object().shape({
  nombre_equipo: yup.string().required('El nombre del equipo es requerido'),
  logo: yup.mixed(),
  logo_temp: yup.string().optional(),
  representante_nombres: yup.string().required('Los nombres son requeridos'),
  representante_apellidos: yup.string().required('Los apellidos son requeridos'),
  representante_correo: yup
    .string()
    .email('Correo electrónico inválido')
    .required('El correo electrónico es requerido'),
  representante_celular: yup
    .string()
    .matches(phoneRegExp, 'El número debe comenzar con +57 seguido de 10 dígitos')
    .required('El número de celular es requerido'),
  aceptacion_datos: yup
    .boolean()
    .oneOf([true], 'Debes aceptar el uso de datos personales')
    .required('Debes aceptar el uso de datos personales'),
  ip_aceptacion: yup.string().optional(),
  fecha_aceptacion: yup.string().optional(),
});

const playerSchema = yup.object().shape({
  nombres: yup.string().required('Los nombres son requeridos'),
  apellidos: yup.string().required('Los apellidos son requeridos'),
  cedula: yup
    .string()
    .matches(/^[0-9]{8,10}$/, 'La cédula debe tener entre 8 y 10 dígitos')
    .required('La cédula es requerida'),
  celular: yup
    .string()
    .matches(phoneRegExp, 'El número debe comenzar con +57 seguido de 10 dígitos')
    .required('El número de celular es requerido'),
  rol: yup
    .string()
    .oneOf(['Capitan', 'Jugador', 'Representante'], 'Rol inválido')
    .required('El rol es requerido'),
  talla_calzado: yup
    .number()
    .min(35, 'La talla mínima es 35')
    .max(50, 'La talla máxima es 50')
    .required('La talla del calzado es requerida'),
});

const step2Schema = yup.object().shape({
  jugadores: yup
    .array()
    .of(playerSchema)
    .test('exactlyTen', 'Debe registrar exactamente 10 jugadores', (value) => {
      return value?.length === 10;
    })
    .test(
      'uniqueCedula',
      'Las cédulas deben ser únicas',
      (value) => {
        if (!value) return true;
        const cedulas = value.map((player) => player?.cedula);
        const uniqueCedulas = new Set(cedulas);
        return cedulas.length === uniqueCedulas.size;
      }
    )
    .test(
      'uniqueCelular',
      'Los números de celular deben ser únicos',
      (value) => {
        if (!value) return true;
        const celulares = value.map((player) => player?.celular);
        const uniqueCelulares = new Set(celulares);
        return celulares.length === uniqueCelulares.size;
      }
    )
    .test(
      'oneCapitanOneRepresentante',
      'Debe haber exactamente un Capitán y un Representante',
      (value) => {
        if (!value) return true;
        const roles = value.map((player) => player?.rol);
        const capitanes = roles.filter((rol) => rol === 'Capitan');
        const representantes = roles.filter((rol) => rol === 'Representante');
        return capitanes.length === 1 && representantes.length === 1;
      }
    )
    .required('Debe registrar los jugadores'),
});

export const formSchema = yup.object().shape({
  step1: step1Schema,
  step2: step2Schema,
});
