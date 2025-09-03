import React, { useState, useEffect } from 'react';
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
  Chip,
  Grid,
} from '@mui/material';
import { useFormContext } from 'react-hook-form';
import type { FieldErrors } from 'react-hook-form';
import type { TeamFormData } from '../types';

const ROLES = ['Capitan', 'Jugador'] as const;

// Componente para el selector de jugadores en móvil
const PlayerSelector = ({ 
  selectedPlayer, 
  onPlayerSelect, 
  playersData 
}: {
  selectedPlayer: number;
  onPlayerSelect: (index: number) => void;
  playersData: any[];
}) => {
  const isPlayerComplete = (playerData: any) => {
    return playerData && 
           playerData.nombres && 
           playerData.apellidos && 
           playerData.cedula && 
           playerData.celular && 
           playerData.rol && 
           playerData.talla_calzado;
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
        Seleccionar Jugador:
      </Typography>
      <Grid container spacing={1}>
        {Array.from({ length: 10 }).map((_, index) => {
          const isSelected = selectedPlayer === index;
          const isComplete = isPlayerComplete(playersData[index]);
          
          return (
            <Box key={index} sx={{ width: '20%', p: 0.5 }}>
              <Chip
                label={index + 1}
                onClick={() => onPlayerSelect(index)}
                variant={isSelected ? "filled" : "outlined"}
                color={isComplete ? "primary" : isSelected ? "secondary" : "default"}
                sx={{
                  width: '100%',
                  height: 40,
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  bgcolor: isComplete ? '#1976d2' : undefined,
                  color: isComplete ? 'white' : undefined,
                  '&:hover': {
                    bgcolor: isComplete ? '#1565c0' : undefined,
                  },
                  border: isSelected && !isComplete ? '2px solid #9c27b0' : undefined,
                }}
              />
            </Box>
          );
        })}
      </Grid>
    </Box>
  );
};

// Componente del formulario para un jugador individual en móvil
const MobilePlayerForm = ({ 
  playerIndex, 
  register, 
  errors,
  watch
}: {
  playerIndex: number;
  register: any;
  errors: any;
  watch: any;
}) => {
  const currentPlayerData = watch(`step2.jugadores.${playerIndex}`) || {};
  return (
    <Card sx={{ backgroundColor: '#fff' }}>
      <CardContent>
        <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
          Jugador #{playerIndex + 1}
        </Typography>
        
        <Box sx={{ display: 'grid', gap: 2 }}>
          <TextField
            fullWidth
            label="Nombres"
            size="small"
            placeholder="ej: Juan Pablo"
            InputLabelProps={{ shrink: true }}
            {...register(`step2.jugadores.${playerIndex}.nombres`)}
            error={!!errors[playerIndex]?.nombres}
            helperText={errors[playerIndex]?.nombres?.message}
          />
          
          <TextField
            fullWidth
            label="Apellidos"
            size="small"
            placeholder="ej: Pérez Gómez"
            InputLabelProps={{ shrink: true }}
            {...register(`step2.jugadores.${playerIndex}.apellidos`)}
            error={!!errors[playerIndex]?.apellidos}
            helperText={errors[playerIndex]?.apellidos?.message}
          />
          
          <TextField
            fullWidth
            label="Cédula"
            size="small"
            placeholder="ej: 1234567890"
            InputLabelProps={{ shrink: true }}
            {...register(`step2.jugadores.${playerIndex}.cedula`)}
            error={!!errors[playerIndex]?.cedula}
            helperText={errors[playerIndex]?.cedula?.message}
          />
          
          <TextField
            fullWidth
            label="Número Celular"
            size="small"
            placeholder="ej: 3001234567"
            InputLabelProps={{ shrink: true }}
            {...register(`step2.jugadores.${playerIndex}.celular`)}
            error={!!errors[playerIndex]?.celular}
            helperText={errors[playerIndex]?.celular?.message}
          />
          
          <TextField
            fullWidth
            label="Talla Calzado"
            size="small"
            type="number"
            inputProps={{ min: 34, max: 45 }}
            placeholder="ej: 40"
            InputLabelProps={{ shrink: true }}
            {...register(`step2.jugadores.${playerIndex}.talla_calzado`)}
            error={!!errors[playerIndex]?.talla_calzado}
            helperText={errors[playerIndex]?.talla_calzado?.message}
          />
          
          <TextField
            select
            fullWidth
            label="Rol"
            size="small"
            value={currentPlayerData.rol || ''}
            InputLabelProps={{ shrink: true }}
            {...register(`step2.jugadores.${playerIndex}.rol`)}
            error={!!errors[playerIndex]?.rol}
            helperText={errors[playerIndex]?.rol?.message}
          >
            <MenuItem value="">
              <em>Seleccionar rol</em>
            </MenuItem>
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
  const [selectedPlayer, setSelectedPlayer] = useState(0);
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<TeamFormData>();
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const formErrors = errors as FieldErrors<TeamFormData>;
  const playerErrors = formErrors.step2?.jugadores || [];
  
  // Obtener los datos actuales de los jugadores para verificar completitud
  const playersData = watch('step2.jugadores') || [];

  // Efecto para cargar los datos del jugador seleccionado
  useEffect(() => {
    if (isMobile && playersData[selectedPlayer]) {
      const currentPlayer = playersData[selectedPlayer];
      
      // Cargar todos los valores del jugador actual
      setValue(`step2.jugadores.${selectedPlayer}.nombres`, currentPlayer.nombres || '');
      setValue(`step2.jugadores.${selectedPlayer}.apellidos`, currentPlayer.apellidos || '');
      setValue(`step2.jugadores.${selectedPlayer}.cedula`, currentPlayer.cedula || '');
      setValue(`step2.jugadores.${selectedPlayer}.celular`, currentPlayer.celular || '');
      setValue(`step2.jugadores.${selectedPlayer}.talla_calzado`, currentPlayer.talla_calzado || 40);
      
      // Para el rol, usar exactamente lo que está en el JSON o valor por defecto
      setValue(`step2.jugadores.${selectedPlayer}.rol`, currentPlayer.rol || 'Jugador');
    } else if (isMobile) {
      // Si no hay datos del jugador, establecer valores por defecto
      setValue(`step2.jugadores.${selectedPlayer}.nombres`, '');
      setValue(`step2.jugadores.${selectedPlayer}.apellidos`, '');
      setValue(`step2.jugadores.${selectedPlayer}.cedula`, '');
      setValue(`step2.jugadores.${selectedPlayer}.celular`, '');
      setValue(`step2.jugadores.${selectedPlayer}.talla_calzado`, 40);
      setValue(`step2.jugadores.${selectedPlayer}.rol`, 'Jugador');
    }
  }, [selectedPlayer, playersData, isMobile, setValue]);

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
          • Es necesario asignar exactamente un Capitán
        </Typography>
        <Typography variant="body1">
          • Las cédulas y números de celular deben ser únicos
        </Typography>
      </Alert>

      {isMobile ? (
        <Box sx={{ mt: 2 }}>
          <PlayerSelector
            selectedPlayer={selectedPlayer}
            onPlayerSelect={setSelectedPlayer}
            playersData={playersData}
          />
          <MobilePlayerForm
            key={selectedPlayer}
            playerIndex={selectedPlayer}
            register={register}
            watch={watch}
            errors={playerErrors}
          />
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
                      placeholder="ej: 3001234567"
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
