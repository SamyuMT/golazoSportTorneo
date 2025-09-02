import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { theme } from './theme/theme';
import { RegistrationForm } from './components/RegistrationForm';
import { TournamentHero } from './components/TournamentHero';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          width: '100%',
          bgcolor: '#f5f5f5',
          overflow: 'hidden',
        }}
      >
        <Box 
          sx={{
            width: '100%',
          }}
        >
          <TournamentHero />
        </Box>
        
        <Box 
          component="main"
          sx={{ 
            flex: 1,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 3, md: 4 },
          }}
        >
          <Box
            sx={{
              width: '100%',
              maxWidth: '1600px',
              mx: 'auto',
            }}
          >
            <RegistrationForm />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
