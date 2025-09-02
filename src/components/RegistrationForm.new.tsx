import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Paper,
  Step,
  StepLabel,
  Stepper,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TeamInformationForm } from './TeamInformationForm';
import { PlayersForm } from './PlayersForm';
import { ConfirmationStep } from './ConfirmationStep';
import { formSchema } from '../validation/schema';
import type { TeamFormData, Team } from '../types';

const steps = ['Datos del Equipo', 'Planilla de Jugadores', 'Confirmación'];
const STORAGE_KEY = 'team_registration_draft';
const WEBHOOK_URL = 'https://miwebhook.com/registro';

export const RegistrationForm: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const loadSavedData = () => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        // Asegurar que los campos existan
        if (!parsedData.step1) parsedData.step1 = {};
        if (!parsedData.step2) parsedData.step2 = {};
        
        // Asegurar que aceptacion_datos se mantenga
        parsedData.step1.aceptacion_datos = parsedData.step1.aceptacion_datos || false;
        
        return parsedData;
      } catch (e) {
        console.error('Error parsing saved data:', e);
        return null;
      }
    }
    return null;
  };

  const initialData = loadSavedData() || {
    step1: {
      nombre_equipo: '',
      logo: undefined,
      logo_temp: undefined,
      representante_nombres: '',
      representante_apellidos: '',
      representante_correo: '',
      representante_celular: '',
      aceptacion_datos: false,
      ip_aceptacion: undefined,
      fecha_aceptacion: undefined,
    },
    step2: {
      jugadores: Array(10).fill({
        nombres: '',
        apellidos: '',
        cedula: '',
        celular: '',
        talla_calzado: 40,
        rol: 'Jugador',
      }),
    },
  };

  const methods = useForm<TeamFormData>({
    defaultValues: initialData,
    mode: 'onBlur',
    resolver: yupResolver(formSchema),
  });

  const watchFormData = methods.watch();
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchFormData));
  }, [watchFormData]);

  const handleNext = async () => {
    if (activeStep === 0) {
      const isValid = await methods.trigger('step1', { shouldFocus: true });
      if (!isValid) return;
    } else if (activeStep === 1) {
      const isValid = await methods.trigger('step2', { shouldFocus: true });
      if (!isValid) return;
    } else if (activeStep === 2) {
      await handleSubmit();
      return;
    }

    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    try {
      const formData = methods.getValues();
      const teamData: Team = {
        nombre_equipo: formData.step1.nombre_equipo,
        logo: formData.step1.logo,
        representante: {
          nombres: formData.step1.representante_nombres,
          apellidos: formData.step1.representante_apellidos,
          correo: formData.step1.representante_correo,
          celular: formData.step1.representante_celular,
          aceptacion_datos: formData.step1.aceptacion_datos,
        },
        jugadores: formData.step2.jugadores,
      };

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ equipo: teamData }),
      });

      if (!response.ok) {
        throw new Error('Error al enviar los datos');
      }

      setActiveStep((prev) => prev + 1);
      localStorage.removeItem(STORAGE_KEY); // Limpiar el borrador al completar
    } catch (error) {
      console.error('Error:', error);
      // Mostrar mensaje de error al usuario
    }
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return <TeamInformationForm />;
      case 1:
        return <PlayersForm />;
      case 2:
        return <ConfirmationStep />;
      default:
        return (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h5" color="success.main" gutterBottom>
              ¡Registro Completado!
            </Typography>
            <Typography>
              El equipo ha sido registrado exitosamente en el torneo.
            </Typography>
          </Box>
        );
    }
  };

  return (
    <Paper 
      elevation={3}
      sx={{ 
        height: '100%',
        borderRadius: { xs: 2, md: 3 },
        overflow: 'hidden',
        bgcolor: 'background.paper',
      }}
    >
      <Box 
        sx={{ 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          p: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Typography 
          variant="h4" 
          align="center" 
          gutterBottom
          sx={{
            fontWeight: 'bold',
            color: 'primary.main',
            mb: { xs: 3, md: 4 },
            fontSize: { xs: '1.75rem', md: '2.25rem' },
          }}
        >
          Registro de Equipo
        </Typography>

        <Stepper 
          activeStep={activeStep} 
          orientation={isMobile ? 'vertical' : 'horizontal'}
          sx={{ 
            py: { xs: 2, md: 4 },
            px: { xs: 0, sm: 4, md: 8 },
            '& .MuiStepLabel-label': {
              typography: 'body1',
              fontWeight: 'medium',
            },
            '& .MuiStepLabel-active': {
              color: 'primary.main',
              fontWeight: 'bold',
            },
          }}
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <FormProvider {...methods}>
          <Box sx={{ 
            flex: 1, 
            mt: { xs: 2, md: 4 },
            display: 'flex',
            flexDirection: 'column',
          }}>
            <Box sx={{ flex: 1 }}>
              {renderStepContent(activeStep)}
            </Box>

            <Box 
              sx={{ 
                mt: { xs: 3, md: 4 },
                display: 'flex', 
                justifyContent: 'space-between',
                gap: 2,
                flexDirection: { xs: 'column', sm: 'row' },
              }}
            >
              <Button
                variant="outlined"
                onClick={handleBack}
                disabled={activeStep === 0}
                size="large"
                startIcon={<span>←</span>}
                fullWidth={isMobile}
                sx={{ 
                  minWidth: { sm: 150 },
                  order: { xs: 2, sm: 1 },
                }}
              >
                Anterior
              </Button>
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={activeStep === steps.length}
                size="large"
                endIcon={activeStep === steps.length - 1 ? undefined : <span>→</span>}
                fullWidth={isMobile}
                sx={{ 
                  minWidth: { sm: 150 },
                  order: { xs: 1, sm: 2 },
                  bgcolor: activeStep === steps.length - 1 ? 'success.main' : 'primary.main',
                  '&:hover': {
                    bgcolor: activeStep === steps.length - 1 ? 'success.dark' : 'primary.dark',
                  }
                }}
              >
                {activeStep === steps.length - 1 ? 'Confirmar y Guardar' : 'Siguiente'}
              </Button>
            </Box>
          </Box>
        </FormProvider>
      </Box>
    </Paper>
  );
};
