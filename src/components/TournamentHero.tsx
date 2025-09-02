import React from 'react';
import { Box, Typography } from '@mui/material';
import Logo from '../assets/images/logo.png';

export const TournamentHero: React.FC = () => {
  return (
    <Box
      sx={{
        background: 'linear-gradient(45deg, #1976d2, #1565c0)',
        color: 'white',
        py: { xs: 4, md: 6 },
        mb: 4,
        position: 'relative',
        overflow: 'hidden',
        width: '100vw',
        left: '50%',
        transform: 'translateX(-50%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("../assets/images/pattern.png")',
          opacity: 0.1,
          zIndex: 1,
        },
      }}
    >
      <Box
        sx={{ 
          position: 'relative', 
          zIndex: 2,
          width: '100%',
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Box
          sx={{
            maxWidth: '1600px',
            mx: 'auto',
            width: '100%',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: { xs: 'center', md: 'flex-start' },
              gap: { xs: 3, md: 6 },
              flexDirection: { xs: 'column', md: 'row' },
            }}
          >
            <Box
              component="img"
              src={Logo}
              alt="Logo del Torneo"
              sx={{
                width: { xs: 120, md: 180 },
                height: 'auto',
              }}
            />
            <Box sx={{ flex: 1 }}>
              <Typography 
                variant="h3" 
                component="h1" 
                gutterBottom 
                sx={{ 
                  fontWeight: 'bold',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                  fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                }}
              >
                GOLAZO SPORT - Torneo Relámpago 2025
              </Typography>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2,
                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
                }}
              >
                ¡Únete a la competencia más emocionante del año! Registra tu equipo y compite por increíbles premios.
              </Typography>
              
              <Box sx={{ mt: 4, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' } }}>
                <Box sx={{ bgcolor: 'rgba(0,0,0,0.2)', p: 2, borderRadius: 2 }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#ffd700' }}>
                    Premios
                  </Typography>
                  <Typography variant="body1" component="div">
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      <li>1er Lugar: $500,000 pesos</li>
                      <li>2do Lugar: 3 canastas de cerveza</li>
                      <li>Refrigerio para todos los participantes</li>
                    </ul>
                  </Typography>
                </Box>
                
                <Box sx={{ bgcolor: 'rgba(0,0,0,0.2)', p: 2, borderRadius: 2 }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#ffd700' }}>
                    Información Importante
                  </Typography>
                  <Typography component="div">
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      <li>Fecha: Domingo 21 de Septiembre</li>
                      <li>Inscripción: Gratuita</li>
                      <li>Arbitraje: $50,000 (pago el día del torneo)</li>
                      <li>Inscripciones hasta: 12 de Septiembre</li>
                    </ul>
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
