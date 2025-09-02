import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  MenuItem,
  Typography,
  Paper,
  Alert,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  Container,
} from '@mui/material';
import { useFormContext } from 'react-hook-form';
import type { FieldErrors } from 'react-hook-form';
import type { TeamFormData } from '../types';

const ROLES = ['Capitan', 'Jugador', 'Representante'] as const;

const MobilePlayerCard = ({ index, register, errors }: {
  index: number;
  register: any;
  errors: any;
}) => {
  return (
    <Card sx={{ mb: 2, backgroundColor: '#fff' }}>
      <CardContent>
        <Typography variant="subtitle2" color="primary" gutterBottom>
          Jugador #{index + 1}
        </Typography>
        
        <Box sx={{ display: 'grid', gap: 2 }}>
          <TextField
            fullWidth
            label="Nombres"
            size="small"
            placeholder="ej: Juan Pablo"
            {...register(`step2.jugadores.${index}.nombres`)}
            error={!!errors[index]?.nombres}
            helperText={errors[index]?.nombres?.message}
          />
          
          <TextField
            fullWidth
            label="Apellidos"
            size="small"
            placeholder="ej: Pérez Gómez"
            {...register(`step2.jugadores.${index}.apellidos`)}
            error={!!errors[index]?.apellidos}
            helperText={errors[index]?.apellidos?.message}
          />
          
          <TextField
            fullWidth
            label="Cédula"
            size="small"
            placeholder="ej: 1234567890"
            {...register(`step2.jugadores.${index}.cedula`)}
            error={!!errors[index]?.cedula}
            helperText={errors[index]?.cedula?.message}
          />
          
          <TextField
            fullWidth
            label="Número Celular"
            size="small"
            placeholder="ej: +573001234567"
            {...register(`step2.jugadores.${index}.celular`)}
            error={!!errors[index]?.celular}
            helperText={errors[index]?.celular?.message}
          />
          
          <TextField
            fullWidth
            label="Talla Calzado"
            size="small"
            type="number"
            inputProps={{ min: 34, max: 45 }}
            placeholder="ej: 40"
            {...register(`step2.jugadores.${index}.talla_calzado`)}
            error={!!errors[index]?.talla_calzado}
            helperText={errors[index]?.talla_calzado?.message}
          />
          
          <TextField
            select
            fullWidth
            label="Rol"
            size="small"
            defaultValue=""
            {...register(`step2.jugadores.${index}.rol`)}
            error={!!errors[index]?.rol}
            helperText={errors[index]?.rol?.message}
          >
            {ROLES.map((rol) => (
              <MenuItem key={rol} value={rol}>
                {rol}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </CardContent>
    </Card>
  );
};

export const PlayersForm: React.FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<TeamFormData>();
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const formErrors = errors as FieldErrors<TeamFormData>;
  const playerErrors = formErrors.step2?.jugadores || [];

  return (
    <Container maxWidth={false}>
      <Typography variant="h5" gutterBottom>
        Planilla de Jugadores
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="body1">
          • Debes registrar exactamente 10 jugadores
        </Typography>
        <Typography variant="body1">
          • Es necesario asignar exactamente un Capitán y un Representante
        </Typography>
        <Typography variant="body1">
          • Las cédulas y números de celular deben ser únicos
        </Typography>
      </Alert>

      {isMobile ? (
        <Box sx={{ mt: 2 }}>
          {Array.from({ length: 10 }).map((_, index) => (
            <MobilePlayerCard
              key={index}
              index={index}
              register={register}
              errors={playerErrors}
            />
          ))}
        </Box>
      ) : (
        <TableContainer 
          component={Paper} 
          sx={{ 
            maxWidth: '100%',
            overflowX: 'auto',
            '& .MuiTable-root': {
              minWidth: 1000,
            },
          }}
        >
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Nombres</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Apellidos</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Cédula</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Número Celular</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Talla Calzado</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Rol</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Array.from({ length: 10 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <TextField
                      fullWidth
                      variant="standard"
                      placeholder="ej: Juan Pablo"
                      {...register(`step2.jugadores.${index}.nombres`)}
                      error={!!playerErrors[index]?.nombres}
                      helperText={playerErrors[index]?.nombres?.message}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      fullWidth
                      variant="standard"
                      placeholder="ej: Pérez Gómez"
                      {...register(`step2.jugadores.${index}.apellidos`)}
                      error={!!playerErrors[index]?.apellidos}
                      helperText={playerErrors[index]?.apellidos?.message}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      fullWidth
                      variant="standard"
                      placeholder="ej: 1234567890"
                      {...register(`step2.jugadores.${index}.cedula`)}
                      error={!!playerErrors[index]?.cedula}
                      helperText={playerErrors[index]?.cedula?.message}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      fullWidth
                      variant="standard"
                      placeholder="ej: +573001234567"
                      {...register(`step2.jugadores.${index}.celular`)}
                      error={!!playerErrors[index]?.celular}
                      helperText={playerErrors[index]?.celular?.message}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      fullWidth
                      variant="standard"
                      type="number"
                      inputProps={{ min: 34, max: 45 }}
                      placeholder="ej: 40"
                      {...register(`step2.jugadores.${index}.talla_calzado`)}
                      error={!!playerErrors[index]?.talla_calzado}
                      helperText={playerErrors[index]?.talla_calzado?.message}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      select
                      fullWidth
                      variant="standard"
                      defaultValue=""
                      {...register(`step2.jugadores.${index}.rol`)}
                      error={!!playerErrors[index]?.rol}
                      helperText={playerErrors[index]?.rol?.message}
                    >
                      {ROLES.map((rol) => (
                        <MenuItem key={rol} value={rol}>
                          {rol}
                        </MenuItem>
                      ))}
                    </TextField>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {formErrors.step2?.jugadores && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {formErrors.step2.jugadores.message}
        </Alert>
      )}
    </Container>
  );
};
