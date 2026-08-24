import { Box, Typography, TextField, InputAdornment, Container } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

export function HeroSection() {
  return (
    <Box className="w-full relative py-24 overflow-hidden">
      {/* Background abstract gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[var(--color-unimart-primary)] rounded-full mix-blend-screen filter blur-[80px] animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[var(--color-unimart-secondary)] rounded-full mix-blend-screen filter blur-[100px] animate-pulse delay-700"></div>
      </div>

      <Container maxWidth="md" className="relative z-10 text-center flex flex-col items-center">
        <Typography variant="h1" className="mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-unimart-primary)] to-[var(--color-unimart-secondary)]">
          Command Your Commerce
        </Typography>
        <Typography variant="h6" color="text.secondary" className="mb-10 max-w-2xl font-normal leading-relaxed">
          The next-generation marketplace for high-performance gear. Discover deals, track inventory in real-time, and gear up faster.
        </Typography>
        
        <TextField 
          variant="outlined" 
          placeholder="Search for RTX 4090, ergonomic chairs..." 
          fullWidth
          sx={{
            maxWidth: '600px',
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(10px)',
              borderRadius: '50px',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'var(--color-unimart-light)',
              paddingRight: '8px',
              transition: 'all 0.3s ease',
              '&:hover, &.Mui-focused': {
                borderColor: 'var(--color-unimart-primary)',
                boxShadow: '0 0 20px rgba(0, 229, 255, 0.2)',
                backgroundColor: 'rgba(255,255,255,0.06)',
              },
              '& fieldset': { border: 'none' },
            }
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'var(--color-unimart-primary)', ml: 1 }} />
                </InputAdornment>
              ),
            }
          }}
        />
      </Container>
    </Box>
  );
}
