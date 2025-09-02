import React from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
} from '@mui/material';
import { useFormContext } from 'react-hook-form';
import type { TeamFormData } from '../types';

export const ConfirmationStep: React.FC = () => {
  const { watch } = useFormContext<TeamFormData>();
  const formData = watch();

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Confirmación de Registro
      </Typography>

      <Stack spacing={3}>
        <Box>
          <Typography variant="h6" gutterBottom>
            Datos del Equipo
          </Typography>
          <Paper sx={{ p: 2 }}>
            <Stack spacing={2}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Nombre del Equipo
                </Typography>
                <Typography>{formData.step1.nombre_equipo}</Typography>
              </Box>
              {formData.step1.logo && (
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Logo
                  </Typography>
                  <Typography>{formData.step1.logo.name}</Typography>
                </Box>
              )}
            </Stack>
          </Paper>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Datos del Representante
          </Typography>
          <Paper sx={{ p: 2 }}>
            <Stack spacing={2}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Nombres y Apellidos
                </Typography>
                <Typography>
                  {formData.step1.representante_nombres} {formData.step1.representante_apellidos}
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Correo Electrónico
                </Typography>
                <Typography>{formData.step1.representante_correo}</Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Número Celular
                </Typography>
                <Typography>{formData.step1.representante_celular}</Typography>
              </Box>
            </Stack>
          </Paper>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Jugadores Registrados
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Nombres</TableCell>
                  <TableCell>Apellidos</TableCell>
                  <TableCell>Número Celular</TableCell>
                  <TableCell>Rol</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {formData.step2.jugadores.map((player, index) => (
                  <TableRow key={index}>
                    <TableCell>{player.nombres}</TableCell>
                    <TableCell>{player.apellidos}</TableCell>
                    <TableCell>{player.celular}</TableCell>
                    <TableCell>{player.rol}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Stack>
    </Box>
  );
};
