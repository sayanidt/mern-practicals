import React from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material'
import TrainReservationForm from './components/TrainReservationForm'
import MovieAppBar from './components/MovieAppBar'
import Home from './pages/Home'

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#6c63ff',
      light: '#a29bfe',
      dark: '#4834d4',
    },
    secondary: {
      main: '#fd79a8',
      light: '#ff8fab',
      dark: '#e84393',
    },
    background: {
      default: '#0a0a0f',
      paper: '#13131a',
    },
    text: {
      primary: '#f0f0f8',
      secondary: '#a0a0b8',
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: 'rgba(108,99,255,0.05)',
            '&:hover fieldset': {
              borderColor: '#6c63ff',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#6c63ff',
            },
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '1rem',
          padding: '10px 28px',
        },
      },
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: 'rgba(108,99,255,0.05)',
          },
        },
      },
    },
  },
})

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exercise1" element={<TrainReservationForm />} />
          <Route path="/exercise2" element={<MovieAppBar />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
