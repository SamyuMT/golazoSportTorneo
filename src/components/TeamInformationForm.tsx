import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  FormControlLabel,
  Checkbox,
  Typography,
  Button,
  Stack,
  Alert,
  FormHelperText,
} from '@mui/material';
import { useFormContext } from 'react-hook-form';
import type { FieldErrors } from 'react-hook-form';
import type { TeamFormData } from '../types';

const STORAGE_KEY = 'team_registration_draft';

export const TeamInformationForm: React.FC = () => {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const {
    register,
    formState: { errors },
    watch,
    setValue,
    getValues,
  } = useFormContext<TeamFormData>();

  const formErrors = errors as FieldErrors<TeamFormData>;
  const watchAceptacion = watch('step1.aceptacion_datos');

  // Cargar datos guardados
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const { step1 } = JSON.parse(savedData);
        // Restaurar logo preview si existe
        if (step1.logo_temp) {
          setLogoPreview(step1.logo_temp);
        }
        
        // Restaurar estado de aceptación
        if (step1.aceptacion_datos) {
          setValue('step1.aceptacion_datos', true);
          if (step1.ip_aceptacion) {
            setValue('step1.ip_aceptacion', step1.ip_aceptacion);
          }
          if (step1.fecha_aceptacion) {
            setValue('step1.fecha_aceptacion', step1.fecha_aceptacion);
          }
        }
      } catch (e) {
        console.error('Error loading saved data:', e);
      }
    }
  }, [setValue]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validar tamaño del archivo (máximo 1MB)
      const maxSize = 1 * 1024 * 1024; // 1MB en bytes
      if (file.size > maxSize) {
        alert('El archivo es demasiado grande. El logo debe ser menor a 1MB.');
        event.target.value = ''; // Limpiar el input
        return;
      }

      // Validar tipo de archivo
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        alert('Formato de archivo no válido. Use: JPEG, PNG, GIF o WebP.');
        event.target.value = ''; // Limpiar el input
        return;
      }

      register('step1.logo').onChange(event);

      // Crear preview URL y guardar en base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setLogoPreview(base64String);
        setValue('step1.logo_temp', base64String);
        
        // Actualizar localStorage
        const currentData = localStorage.getItem(STORAGE_KEY);
        if (currentData) {
          try {
            const parsedData = JSON.parse(currentData);
            parsedData.step1.logo_temp = base64String;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(parsedData));
          } catch (e) {
            console.error('Error updating localStorage:', e);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAceptacionChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = event.target.checked;
    setValue('step1.aceptacion_datos', isChecked);

    if (isChecked && !getValues('step1.ip_aceptacion')) {
      try {
        // Obtener IP del usuario
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        const ip = data.ip;
        
        setValue('step1.ip_aceptacion', ip);
        setValue('step1.fecha_aceptacion', new Date().toISOString());
        
        // Actualizar localStorage
        const currentData = localStorage.getItem(STORAGE_KEY);
        if (currentData) {
          const parsedData = JSON.parse(currentData);
          parsedData.step1.aceptacion_datos = true;
          parsedData.step1.ip_aceptacion = ip;
          parsedData.step1.fecha_aceptacion = new Date().toISOString();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsedData));
        }
      } catch (error) {
        console.error('Error al obtener la IP:', error);
        // Si falla, guardar al menos la fecha
        setValue('step1.fecha_aceptacion', new Date().toISOString());
      }
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Datos del equipo y representante
      </Typography>

      <Stack spacing={3}>
        <TextField
          label="Nombre del Equipo"
          fullWidth
          {...register('step1.nombre_equipo')}
          error={!!formErrors.step1?.nombre_equipo}
          helperText={formErrors.step1?.nombre_equipo?.message}
        />

        <Box>
          <Button
            variant="outlined"
            component="label"
            sx={{ mb: 1 }}
          >
            Subir Logo del Equipo (Opcional)
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleFileChange}
            />
          </Button>
          
          <Typography variant="caption" display="block" color="text.secondary" sx={{ mb: 2 }}>
            Formatos permitidos: JPEG, PNG, GIF, WebP • Tamaño máximo: 1MB
          </Typography>

          {logoPreview && (
            <Box sx={{ mt: 2, maxWidth: 200 }}>
              <Typography variant="subtitle2" gutterBottom>
                Vista previa:
              </Typography>
              <img
                src={logoPreview}
                alt="Logo Preview"
                style={{ 
                  width: '100%', 
                  height: 'auto',
                  border: '1px solid #ddd',
                  borderRadius: '8px'
                }}
              />
              <Button
                size="small"
                onClick={() => {
                  setLogoPreview(null);
                  setValue('step1.logo_temp', undefined);
                  setValue('step1.logo', undefined);
                }}
                sx={{ mt: 1 }}
              >
                Remover logo
              </Button>
            </Box>
          )}
        </Box>

        <TextField
          label="Nombres del Representante"
          fullWidth
          {...register('step1.representante_nombres')}
          error={!!formErrors.step1?.representante_nombres}
          helperText={formErrors.step1?.representante_nombres?.message}
        />

        <TextField
          label="Apellidos del Representante"
          fullWidth
          {...register('step1.representante_apellidos')}
          error={!!formErrors.step1?.representante_apellidos}
          helperText={formErrors.step1?.representante_apellidos?.message}
        />

        <TextField
          label="Correo Electrónico"
          fullWidth
          type="email"
          {...register('step1.representante_correo')}
          error={!!formErrors.step1?.representante_correo}
          helperText={formErrors.step1?.representante_correo?.message}
        />

        <TextField
          label="Número de Celular"
          fullWidth
          placeholder="ej: 3001234567"
          {...register('step1.representante_celular')}
          error={!!formErrors.step1?.representante_celular}
          helperText={formErrors.step1?.representante_celular?.message}
        />

        <Box sx={{ mt: 2 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={watchAceptacion}
                onChange={handleAceptacionChange}
              />
            }
            label={
              <Typography variant="body2">
                Acepto el tratamiento de mis datos personales según la política de privacidad
              </Typography>
            }
          />
          {formErrors.step1?.aceptacion_datos && (
            <FormHelperText error>
              {formErrors.step1.aceptacion_datos.message}
            </FormHelperText>
          )}
          {watchAceptacion && (
            <Alert severity="success" sx={{ mt: 1 }}>
              Aceptación registrada exitosamente
              {getValues('step1.fecha_aceptacion') && (
                <Typography variant="caption" display="block">
                  {new Date(getValues('step1.fecha_aceptacion') as string).toLocaleString()}
                </Typography>
              )}
            </Alert>
          )}
        </Box>
      </Stack>
    </Box>
  );
};
